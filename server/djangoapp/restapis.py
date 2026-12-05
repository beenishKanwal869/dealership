import os
import requests

BACKEND_URL = os.environ.get("BACKEND_URL", "http://localhost:3030")
SENTIMENT_URL = os.environ.get("SENTIMENT_URL", "http://localhost:5050")


def get_request(endpoint):
    try:
        return requests.get(BACKEND_URL + endpoint, timeout=10).json()
    except requests.RequestException:
        return None


def analyze_review_sentiments(text):
    try:
        return requests.get(f"{SENTIMENT_URL}/analyze/{text}", timeout=10).json()
    except requests.RequestException:
        return {"sentiment": "neutral"}


def post_review(data):
    try:
        return requests.post(BACKEND_URL + "/insert_review", json=data, timeout=10).json()
    except requests.RequestException:
        return None
