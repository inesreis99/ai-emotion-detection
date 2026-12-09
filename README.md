# BrandPulse AI | Customer Feedback Intelligence

An English-language text emotion analysis application for exploring customer reviews, brand conversations and campaign feedback. Built with Flask and a locally running pretrained transformer.

## Features

- Seven emotion scores: anger, disgust, fear, joy, neutral, sadness and surprise.
- Interactive dashboard with dominant emotion and score bars.
- Example marketing feedback, input validation and loading/error states.
- Rule-based suggestions for follow-up marketing actions.
- Local inference, without a paid inference API. Initial model download requires internet access.

## Architecture

```mermaid
flowchart LR
    A[Customer feedback] --> B[HTML CSS JS dashboard]
    B -->|POST JSON| C[Flask API]
    C --> D[Transformers pipeline]
    D --> E[DistilRoBERTa / PyTorch]
    E --> D --> C -->|Seven scores| B
```

## Technology stack

Python · Flask · PyTorch · Hugging Face Transformers · DistilRoBERTa · JavaScript · HTML · CSS · unittest

Model: [j-hartmann/emotion-english-distilroberta-base](https://huggingface.co/j-hartmann/emotion-english-distilroberta-base).

## Run locally

Use a supported Python installation with PyTorch compatibility (Python 3.10+ recommended for new installations).

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python server.py
```

Open http://127.0.0.1:5001. The first analysis may take longer while model files download and load. On subsequent requests the classifier is cached in memory. Inference uses CPU for portability.

## Tests

```bash
python -m unittest test_emotion_detection -v
```

These offline unit tests check validation, score handling and model label handling with mocked outputs; they do not measure prediction accuracy. To check real inference, submit customer feedback in the dashboard.

## Limitations

The model estimates emotional signals in English text; sarcasm, domain-specific language and mixed emotions can produce inaccurate scores. Scores are not calibrated measures of actual human feelings. Long inputs may be truncated to model limits. Marketing suggestions are fixed rules based on the top label, not generated business recommendations. This single-comment prototype is not a production analytics system or a trained-on-customer-data model.

## Acknowledgments

Extended from the IBM Skills Network [guided emotion detection starter project](https://github.com/ibm-developer-skills-network/oaqjp-final-project-emb-ai) with AI-assisted implementation of a local transformer backend and a custom marketing-focused interface. Original repository history and license are retained. The pretrained model is credited to its publisher; see its model card for terms and training details.
