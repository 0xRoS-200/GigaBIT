import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    DATABASE_URL = "sqlite:///./playlogix.db"

# Supabase hands out plain postgresql:// URLs. Newer SQLAlchemy reads that as the psycopg (v3) driver,
# older versions as psycopg2; we install psycopg2, so name it explicitly to behave the same everywhere.
for _prefix in ("postgres://", "postgresql://"):
    if DATABASE_URL.startswith(_prefix):
        DATABASE_URL = "postgresql+psycopg2://" + DATABASE_URL[len(_prefix):]
        break

# For SQLite, we need check_same_thread=False. For Postgres, we don't.
if DATABASE_URL.startswith("sqlite"):
    engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
else:
    engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Dependency to yield database sessions safely to endpoints
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()