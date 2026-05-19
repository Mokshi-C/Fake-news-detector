from pathlib import Path

from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)
CORS(app)

BASE_DIR = Path(__file__).resolve().parent

with open(BASE_DIR / "model.pkl", "rb") as model_file:
    model = pickle.load(model_file)

with open(BASE_DIR / "vectorizer.pkl", "rb") as vectorizer_file:
    vectorizer = pickle.load(vectorizer_file)


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})


@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json(silent=True) or {}
    news = data.get("news", "").strip()

    if not news:
        return jsonify({"error": "Please enter a news article."}), 400

    transformed_news = vectorizer.transform([news])
    prediction = model.predict(transformed_news)
    result = prediction[0] + " NEWS"

    return jsonify({
        "prediction": result
    })

if __name__ == '__main__':
    app.run(host="127.0.0.1", port=5000, debug=True)
