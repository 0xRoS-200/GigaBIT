import os
from sqlalchemy import create_engine, text

DATABASE_URL = "postgresql://postgres.ecwtueshedvwkadksrvz:Rks%212345Rohit@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres?sslmode=require"
engine = create_engine(DATABASE_URL)

with engine.connect() as conn:
    try:
        conn.execute(text("INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true) ON CONFLICT (id) DO NOTHING;"))
        
        try:
            conn.execute(text("""
                CREATE POLICY "Public Access" ON storage.objects FOR SELECT 
                USING (bucket_id = 'avatars');
            """))
            print("Read policy created.")
        except Exception as e:
            print("Read policy might already exist:", str(e).split('\n')[0])
            
        try:
            conn.execute(text("""
                CREATE POLICY "Allow public uploads" ON storage.objects FOR INSERT 
                WITH CHECK (bucket_id = 'avatars');
            """))
            print("Insert policy created.")
        except Exception as e:
            print("Insert policy might already exist:", str(e).split('\n')[0])
            
        try:
            conn.execute(text("""
                CREATE POLICY "Allow public updates" ON storage.objects FOR UPDATE 
                USING (bucket_id = 'avatars');
            """))
            print("Update policy created.")
        except Exception as e:
            print("Update policy might already exist:", str(e).split('\n')[0])
            
        conn.commit()
        print("Bucket creation process finished.")
    except Exception as e:
        print("Fatal Error:", e)
