import sqlite3

def upgrade():
    conn = sqlite3.connect('playlogix.db')
    c = conn.cursor()
    columns_to_add = [
        ("location", "VARCHAR"),
        ("linkedin", "VARCHAR"),
        ("github", "VARCHAR"),
        ("skills", "VARCHAR"),
        ("photo_url", "VARCHAR"),
        ("role", "VARCHAR DEFAULT 'user'")
    ]
    for col_name, col_type in columns_to_add:
        try:
            c.execute(f"ALTER TABLE users ADD COLUMN {col_name} {col_type}")
            print(f"Added {col_name}")
        except sqlite3.OperationalError as e:
            if "duplicate column name" in str(e):
                print(f"Column {col_name} already exists")
            else:
                print(f"Error adding {col_name}: {e}")
    conn.commit()
    conn.close()

if __name__ == "__main__":
    upgrade()
