import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)

with engine.connect() as conn:
    try:
        conn.execute(text("DELETE FROM users;"))
        conn.commit()
        print("Cleared users table.")
    except Exception as e:
        conn.rollback()
        print("Error clearing users:", e)
        
    columns = {
        "location": "VARCHAR",
        "linkedin": "VARCHAR",
        "github": "VARCHAR",
        "skills": "VARCHAR",
        "photo_url": "VARCHAR",
        "role": "VARCHAR DEFAULT 'user'"
    }
    
    for col, col_type in columns.items():
        try:
            conn.execute(text(f"ALTER TABLE users ADD COLUMN {col} {col_type};"))
            conn.commit()
            print(f"Added column {col}.")
        except Exception as e:
            conn.rollback()
            print(f"Column {col} might already exist or error: {str(e).split(chr(10))[0]}")
