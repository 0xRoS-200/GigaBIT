from collections import defaultdict
from datetime import datetime, timezone
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session, joinedload

from core.security import get_current_user
from database.connection import get_db
from database.models import (
    Hackathon, HackathonParticipant, HackathonProblem, HackathonSubmission, Problem, User, UserSolve, utcnow,
)

router = APIRouter(prefix="/api")

WRONG_ATTEMPT_PENALTY_MINUTES = 5


def _iso(dt: datetime) -> str:
    """Times are stored as naive UTC; the trailing Z tells the browser so."""
    return dt.isoformat() + "Z"


def _status(h: Hackathon, now: datetime) -> str:
    if now < h.starts_at:
        return "upcoming"
    return "live" if now <= h.ends_at else "ended"


def _require_admin(user: User = Depends(get_current_user)) -> User:
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required.")
    return user


def _get(db: Session, hackathon_id: int) -> Hackathon:
    h = (
        db.query(Hackathon)
        .options(joinedload(Hackathon.problems).joinedload(HackathonProblem.problem), joinedload(Hackathon.participants))
        .filter(Hackathon.id == hackathon_id)
        .first()
    )
    if not h:
        raise HTTPException(status_code=404, detail="Hackathon not found.")
    return h


# ---------------------------------------------------------------- leaderboard

def compute_leaderboard(db: Session, h: Hackathon) -> list:
    """Rank by points, then by total time. Time is minutes from the start to each first accepted answer,
    plus a penalty for every wrong attempt on a problem before it was solved."""
    points = {hp.problem_id: hp.points for hp in h.problems}
    solved: dict = defaultdict(dict)       # user_id -> {problem_id: submitted_at of first accept}
    wrong: dict = defaultdict(lambda: defaultdict(int))
    subs = db.query(HackathonSubmission).filter(HackathonSubmission.hackathon_id == h.id).order_by(
        HackathonSubmission.submitted_at, HackathonSubmission.id).all()
    for s in subs:
        if s.problem_id not in points or s.problem_id in solved[s.user_id]:
            continue
        if s.passed:
            solved[s.user_id][s.problem_id] = s.submitted_at
        else:
            wrong[s.user_id][s.problem_id] += 1

    rows = []
    for p in h.participants:
        user_solved = solved.get(p.user_id, {})
        minutes = sum(
            (t - h.starts_at).total_seconds() / 60 + WRONG_ATTEMPT_PENALTY_MINUTES * wrong[p.user_id][pid]
            for pid, t in user_solved.items()
        )
        u = p.user
        rows.append({
            "user_id": p.user_id,
            "name": (u.name or "").strip() or "Anonymous",
            "photo_url": u.photo_url,
            "score": sum(points[pid] for pid in user_solved),
            "solved": len(user_solved),
            "minutes": round(minutes, 1),
        })
    rows.sort(key=lambda r: (-r["score"], r["minutes"], r["name"].lower()))
    for i, r in enumerate(rows, start=1):
        r["rank"] = i
    return rows


# ---------------------------------------------------------------- hooks used by /api/evaluate

def check_contest_submission(db: Session, hackathon_id: int, user: User, problem: Problem) -> Hackathon:
    """Reject a contest submission that is outside the window, from a non-participant, or for a problem
    that is not part of the contest. Returns the hackathon when allowed."""
    h = _get(db, hackathon_id)
    now = utcnow()
    if now < h.starts_at:
        raise HTTPException(status_code=403, detail="This hackathon has not started yet.")
    if now > h.ends_at:
        raise HTTPException(status_code=403, detail="This hackathon has ended. Submissions are closed.")
    if not any(p.user_id == user.id for p in h.participants):
        raise HTTPException(status_code=403, detail="Join the hackathon before submitting.")
    if not any(hp.problem_id == problem.id for hp in h.problems):
        raise HTTPException(status_code=400, detail="This problem is not part of the hackathon.")
    return h


def record_contest_submission(db: Session, h: Hackathon, user: User, problem: Problem, passed: bool) -> None:
    db.add(HackathonSubmission(hackathon_id=h.id, user_id=user.id, problem_id=problem.id, passed=passed))
    db.commit()


# ---------------------------------------------------------------- endpoints

def _summary(h: Hackathon, now: datetime, me: User) -> dict:
    return {
        "id": h.id,
        "title": h.title,
        "description": h.description or "",
        "starts_at": _iso(h.starts_at),
        "ends_at": _iso(h.ends_at),
        "status": _status(h, now),
        "problem_count": len(h.problems),
        "participant_count": len(h.participants),
        "joined": any(p.user_id == me.id for p in h.participants),
    }


@router.get("/hackathons")
def list_hackathons(db: Session = Depends(get_db), me: User = Depends(get_current_user)):
    now = utcnow()
    items = (
        db.query(Hackathon)
        .options(joinedload(Hackathon.problems), joinedload(Hackathon.participants))
        .order_by(Hackathon.starts_at.desc())
        .all()
    )
    return [_summary(h, now, me) for h in items]


@router.get("/hackathons/{hackathon_id}")
def get_hackathon(hackathon_id: int, db: Session = Depends(get_db), me: User = Depends(get_current_user)):
    h = _get(db, hackathon_id)
    now = utcnow()
    data = _summary(h, now, me)
    # The problem set stays hidden until the contest starts, so nobody gets a head start.
    if data["status"] == "upcoming" and me.role != "admin":
        data["problems"] = []
        return data
    mine = {
        s.problem_id
        for s in db.query(HackathonSubmission).filter(
            HackathonSubmission.hackathon_id == h.id, HackathonSubmission.user_id == me.id, HackathonSubmission.passed.is_(True))
    }
    data["problems"] = [
        {
            "problem_id": hp.problem_id,
            "title": hp.problem.title,
            "difficulty": hp.problem.difficulty,
            "points": hp.points,
            "solved": hp.problem_id in mine,
        }
        for hp in h.problems
    ]
    return data


@router.post("/hackathons/{hackathon_id}/join")
def join_hackathon(hackathon_id: int, db: Session = Depends(get_db), me: User = Depends(get_current_user)):
    h = _get(db, hackathon_id)
    if _status(h, utcnow()) == "ended":
        raise HTTPException(status_code=403, detail="This hackathon has ended.")
    if not any(p.user_id == me.id for p in h.participants):
        db.add(HackathonParticipant(hackathon_id=h.id, user_id=me.id))
        db.commit()
    return {"joined": True}


@router.get("/hackathons/{hackathon_id}/leaderboard")
def leaderboard(hackathon_id: int, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    h = _get(db, hackathon_id)
    for p in h.participants:  # load users once for the names
        _ = p.user
    return {"status": _status(h, utcnow()), "rows": compute_leaderboard(db, h)}


class HackathonCreate(BaseModel):
    title: str = Field(min_length=3, max_length=100)
    description: str = Field(default="", max_length=2000)
    starts_at: datetime
    ends_at: datetime
    problem_ids: List[int] = Field(min_length=1, max_length=20)
    points_each: int = Field(default=100, ge=10, le=1000)


def _to_naive_utc(dt: datetime) -> datetime:
    return dt.astimezone(timezone.utc).replace(tzinfo=None) if dt.tzinfo else dt


@router.post("/admin/hackathons")
def create_hackathon(req: HackathonCreate, db: Session = Depends(get_db), admin: User = Depends(_require_admin)):
    starts, ends = _to_naive_utc(req.starts_at), _to_naive_utc(req.ends_at)
    if ends <= starts:
        raise HTTPException(status_code=422, detail="The end time must be after the start time.")
    if ends <= utcnow():
        raise HTTPException(status_code=422, detail="The end time is already in the past.")
    ids = list(dict.fromkeys(req.problem_ids))
    found = {p.id for p in db.query(Problem).filter(Problem.id.in_(ids), Problem.status != "draft")}
    missing = [i for i in ids if i not in found]
    if missing:
        raise HTTPException(status_code=422, detail=f"Unknown or unpublished problems: {missing}")

    h = Hackathon(title=req.title.strip(), description=req.description.strip(), starts_at=starts, ends_at=ends, created_by=admin.id)
    db.add(h)
    db.flush()
    db.add_all([HackathonProblem(hackathon_id=h.id, problem_id=pid, position=i, points=req.points_each) for i, pid in enumerate(ids)])
    db.commit()
    return {"id": h.id}


@router.delete("/admin/hackathons/{hackathon_id}")
def delete_hackathon(hackathon_id: int, db: Session = Depends(get_db), _: User = Depends(_require_admin)):
    h = db.query(Hackathon).filter(Hackathon.id == hackathon_id).first()
    if not h:
        raise HTTPException(status_code=404, detail="Hackathon not found.")
    db.delete(h)
    db.commit()
    return {"message": "Hackathon deleted."}


@router.get("/me/solved")
def my_solved(db: Session = Depends(get_db), me: User = Depends(get_current_user)):
    return {"problem_ids": [s.problem_id for s in db.query(UserSolve).filter(UserSolve.user_id == me.id)]}
