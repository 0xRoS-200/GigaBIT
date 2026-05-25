import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)

with engine.connect() as conn:
    try:
        # Delete from public.users just in case
        conn.execute(text("DELETE FROM public.users;"))
        # Delete from auth.users (Supabase Authentication table)
        conn.execute(text("DELETE FROM auth.users;"))
        conn.commit()
        print("Successfully wiped all authentication and database users.")
    except Exception as e:
        conn.rollback()
        print("Error:", e)
