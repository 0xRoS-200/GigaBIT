from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from database.connection import Base

class Problem(Base):
    __tablename__ = "problems"

    id = Column(Integer, primary_key=True, index=True)
    problem_key = Column(String, unique=True, index=True, nullable=False) # e.g., "add"
    title = Column(String, nullable=False)
    target_function = Column(String, nullable=False) # e.g., "add"

    # Relationship link to child test cases
    test_cases = relationship("TestCase", back_populates="problem", cascade="all, delete-orphan")

class TestCase(Base):
    __tablename__ = "test_cases"

    id = Column(Integer, primary_key=True, index=True)
    problem_id = Column(Integer, ForeignKey("problems.id", ondelete="CASCADE"), nullable=False)
    inputs = Column(String, nullable=False)      # JSON string representation like "[5, 3]"
    expected = Column(String, nullable=False)    # Raw expected answer string like "8"

    problem = relationship("Problem", back_populates="test_cases")