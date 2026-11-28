import sqlite3

def delete_all_users():
    conn = sqlite3.connect('playlogix.db')
    c = conn.cursor()
    c.execute("DELETE FROM users")
    conn.commit()
    print("Deleted all users!")
    conn.close()

if __name__ == "__main__":
    delete_all_users()
