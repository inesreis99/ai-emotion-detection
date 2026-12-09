"""BrandPulse AI: Flask web app and JSON inference endpoint."""
from flask import Flask, jsonify, render_template, request
from EmotionDetection import emotion_detector

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 64 * 1024


@app.get('/')
def index():
    return render_template('index.html')


@app.post('/api/analyze')
def analyze():
    payload = request.get_json(silent=True)
    text = payload.get('text') if isinstance(payload, dict) else None
    if not isinstance(text, str) or not text.strip():
        return jsonify(error='Enter some customer feedback first.'), 400
    if len(text) > 1000:
        return jsonify(error='Please use no more than 1,000 characters.'), 400
    try:
        return jsonify(emotion_detector(text))
    except Exception:
        app.logger.exception('Emotion inference failed')
        return jsonify(error='The model could not analyze this text. Check the server terminal and try again.'), 503


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5001)
