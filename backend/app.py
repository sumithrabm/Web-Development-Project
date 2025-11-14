from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from models import db, Feedback
from sentiment_analyzer import analyze_sentiment

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///feedbacks.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

with app.app_context():
    db.create_all()

@app.route('/feedback', methods=['POST'])
def add_feedback():
    data = request.get_json()
    name = data.get('name')
    rating = data.get('rating')
    comment = data.get('comment')

    sentiment = analyze_sentiment(comment)
    new_feedback = Feedback(name=name, rating=rating, comment=comment, sentiment=sentiment)

    db.session.add(new_feedback)
    db.session.commit()

    return jsonify({"message": "Feedback added successfully!", "feedback": {
        "id": new_feedback.id,
        "name": name,
        "rating": rating,
        "comment": comment,
        "sentiment": sentiment
    }}), 201

@app.route('/feedback', methods=['GET'])
def get_feedbacks():
    feedbacks = Feedback.query.all()
    output = []
    for f in feedbacks:
        output.append({
            "id": f.id,
            "name": f.name,
            "rating": f.rating,
            "comment": f.comment,
            "sentiment": f.sentiment
        })
    return jsonify({"feedbacks": output})

if __name__ == '__main__':
    app.run(debug=True)
