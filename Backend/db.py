import mysql.connector


# mysql - wezume(resume)
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="mysql123",
    database="wezume"
)