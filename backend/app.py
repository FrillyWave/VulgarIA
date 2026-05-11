from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///comments.db"

db = SQLAlchemy(app)

class Comment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    article_id = db.Column(db.Integer, nullable=False)
    username = db.Column(db.String(100), nullable=False)
    content = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

with app.app_context():
    db.create_all()

@app.route("/comments", methods=["POST"])
def add_comment():
    data = request.json

    comment = Comment(
        article_id=data["article_id"],
        username=data["username"],
        content=data["content"]
    )

    db.session.add(comment)
    db.session.commit()

    return jsonify({"message": "Comment added"})

@app.route("/comments/<int:article_id>", methods=["GET"])
def get_comments(article_id):

    comments = Comment.query.filter_by(article_id=article_id).all()

    result = []

    for c in comments:
        result.append({
            "id": c.id,
            "username": c.username,
            "content": c.content,
            "created_at": c.created_at
        })

    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)