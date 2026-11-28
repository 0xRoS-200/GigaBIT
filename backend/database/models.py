import json
from sqlalchemy import Column, Integer, String, ForeignKey, Float
from sqlalchemy.orm import relationship
from database.connection import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True) # Supabase UUID
    email = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, nullable=True)
    score = Column(Integer, default=0)
    questions_solved = Column(Integer, default=0)
    
    # Dynamic Profile fields
    location = Column(String, nullable=True)
    linkedin = Column(String, nullable=True)
    github = Column(String, nullable=True)
    skills = Column(String, nullable=True) # Comma separated or JSON string
    photo_url = Column(String, nullable=True)
    role = Column(String, default="user")

class Problem(Base):
    __tablename__ = "problems"

    id = Column(Integer, primary_key=True, index=True)
    problem_key = Column(String, unique=True, index=True, nullable=False)
    title = Column(String, nullable=False)
    target_function = Column(String, nullable=False)
    
    # Rich fields for dynamic rendering
    difficulty = Column(String, default="Easy")
    acceptance = Column(String, default="0%")
    frequency = Column(String, default="Low")
    tags = Column(String, default="[]") # JSON string array
    description = Column(String, default="")
    examples = Column(String, default="[]") # JSON string array of examples
    constraints = Column(String, default="[]") # JSON string array
    starter_code = Column(String, default="{}") # JSON string of lang:code
    solution_code = Column(String, default="{}") # JSON string of lang:code
    companies = Column(String, default="[]") # JSON string array of company-style labels
    status = Column(String, default="published") # "published" or "draft" (AI-generated, awaiting review)

    # Relationship link to child test cases
    test_cases = relationship("TestCase", back_populates="problem", cascade="all, delete-orphan")

class ComplexityAnalysis(Base):
    """Cached Gemini complexity analysis, keyed by a hash of language + code."""
    __tablename__ = "complexity_analyses"

    code_hash = Column(String, primary_key=True)
    result = Column(String, nullable=False)  # JSON string

class TestCase(Base):
    __tablename__ = "test_cases"

    id = Column(Integer, primary_key=True, index=True)
    problem_id = Column(Integer, ForeignKey("problems.id", ondelete="CASCADE"), nullable=False)
    inputs = Column(String, nullable=False)      # JSON string representation like "[5, 3]"
    expected = Column(String, nullable=False)    # Raw expected answer string like "8"

    problem = relationship("Problem", back_populates="test_cases")
