from flask import Flask, request, jsonify
from flask_cors import CORS
from db import db

app = Flask(__name__)
CORS(app)

# Home route - URL Endpoint
@app.route("/")
def home():
    return "Backend running"

# POST - Save Resume - Save button
@app.route("/resume", methods=["POST"])
def create_resume():
    data = request.json
    cursor = db.cursor()

    query = """
    INSERT INTO resume (name, email, phone, skills, summary, experience)
    VALUES (%s,%s,%s,%s,%s,%s)
    """

    values = (
        data['name'],
        data['email'],
        data['phone'],
        data['skills'],
        data['summary'],
        data['experience'],
    )

    cursor.execute(query, values)
    db.commit()
    resume_id = cursor.lastrowid

    return jsonify({"message": "Resume saved successfully",
                    "id": resume_id
                    })


# GET - Fetch Resume by ID  -  Load Button
@app.route("/resume/<int:id>", methods=["GET"])
def get_resume(id):
    cursor = db.cursor(dictionary=True)

    query = "SELECT * FROM resume WHERE id=%s"
    cursor.execute(query, (id,))
    result = cursor.fetchone()

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)