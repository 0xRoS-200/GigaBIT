import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)

with engine.connect() as conn:
    try:
        conn.execute(text("DELETE FROM storage.buckets WHERE id = 'avatars';"))
        conn.commit()
        print("Deleted broken bucket row.")
    except Exception as e:
        conn.rollback()
        print("Error:", e)
