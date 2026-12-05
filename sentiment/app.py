import os

from flask import Flask, jsonify

app = Flask(__name__)
POSITIVE = {"fantastic", "great", "excellent", "good", "love", "amazing", "friendly", "best"}
NEGATIVE = {"bad", "terrible", "awful", "worst", "rude", "slow", "poor", "hate"}


@app.route("/analyze/<text>")
def analyze(text):
    words = {w.strip(".,!?").lower() for w in text.split()}
    score = len(words & POSITIVE) - len(words & NEGATIVE)
    label = "positive" if score > 0 else "negative" if score < 0 else "neutral"
    return jsonify({"sentiment": label})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5050)))
