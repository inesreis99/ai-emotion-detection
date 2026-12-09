"""Local transformer inference for English-language customer feedback."""
from functools import lru_cache

MODEL_ID = 'j-hartmann/emotion-english-distilroberta-base'
EMOTIONS = ('anger', 'disgust', 'fear', 'joy', 'neutral', 'sadness', 'surprise')


@lru_cache(maxsize=1)
def get_classifier():
    """Load the model once per process; CPU works across Mac and PC."""
    from transformers import pipeline
    return pipeline('text-classification', model=MODEL_ID, device=-1)


def emotion_detector(text_to_analyze):
    """Return all seven model scores and the highest scoring label."""
    if not isinstance(text_to_analyze, str) or not text_to_analyze.strip():
        raise ValueError('Enter some customer feedback first.')
    predictions = get_classifier()(text_to_analyze.strip(), top_k=None, truncation=True)
    scores = {item['label'].lower(): float(item['score']) for item in predictions}
    if set(scores) != set(EMOTIONS):
        raise RuntimeError('Unexpected model labels.')
    return {**scores, 'dominant_emotion': max(scores, key=scores.get)}
