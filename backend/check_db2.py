import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)

with engine.connect() as conn:
    result = conn.execute(text("SELECT problem_key, target_function, starter_code FROM problems;")).fetchall()
    for row in result:
        print(f"Problem: {row[0]}")
        print(f"Target Fn: {row[1]}")
        print(row[2])
        print("-" * 40)
