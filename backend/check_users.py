import sqlite3

def check():
    conn = sqlite3.connect('playlogix.db')
    c = conn.cursor()
    c.execute("SELECT email, name, role, length(photo_url) FROM users")
    users = c.fetchall()
    print("USERS:", users)
    conn.close()

if __name__ == "__main__":
    check()
