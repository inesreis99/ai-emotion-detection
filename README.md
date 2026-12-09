# AI Emotion Detection

A Python web application that analyzes written text using natural language processing (NLP). It returns scores for anger, disgust, fear, joy and sadness, and identifies the dominant emotion.

## Features

- Text-based emotion classification with five emotion scores.
- REST API integration with an external Watson NLP model.
- Flask web interface with HTML and JavaScript.
- HTTP 400 error handling and invalid-input feedback.
- Five automated tests covering the supported emotions.

## Technology stack

Python · Flask · Requests · Watson NLP · HTML · JavaScript · unittest · Pylint

## Architecture

```mermaid
flowchart LR
    A[Web interface] --> B[Flask backend]
    B --> C[EmotionDetection package]
    C --> D[Watson NLP API]
    D --> C
    C --> B
    B --> A
```

## Run the application

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python server.py
```

Open `http://localhost:5000`. The existing `templates/` and `static/` directories are required.

**Environment requirement:** The Watson NLP endpoint is provided by the Skills Network lab. It may not be reachable outside that environment. Running the application elsewhere requires an accessible compatible inference endpoint and any required authentication. No public live deployment is included.

## Testing

```bash
python -m unittest test_emotion_detection
python -m pip install pylint
python -m pylint server.py
```

The original lab run passed all five unit tests and achieved a Pylint score of 10/10 for `server.py`. The tests make real API calls and need access to the inference service.

## Limitations

The model estimates emotions from text; it cannot determine a person's actual emotional state. The original implementation handles HTTP 400 but does not yet handle all network or API failures.

## Acknowledgments

Developed as a guided learning project using the [IBM Skills Network starter repository](https://github.com/ibm-developer-skills-network/oaqjp-final-project-emb-ai). Original starter files and license are retained.
