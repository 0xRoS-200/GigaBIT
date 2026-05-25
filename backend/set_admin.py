import sqlite3
conn = sqlite3.connect('gigabit.db')
c = conn.cursor()
c.execute("UPDATE users SET role='admin'")
conn.commit()
conn.close()
