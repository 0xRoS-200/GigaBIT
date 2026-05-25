import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)

with engine.connect() as conn:
    result = conn.execute(text("SELECT problem_key, starter_code FROM problems LIMIT 2;")).fetchall()
    for row in result:
        print(f"Problem: {row[0]}")
        print(row[1])
        print("-" * 40)
