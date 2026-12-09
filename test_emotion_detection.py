"""Offline unit tests with mocked model outputs; no AI accuracy claim."""
import unittest
from unittest.mock import patch
from EmotionDetection.emotion_detection import emotion_detector, EMOTIONS


class EmotionTests(unittest.TestCase):
    def test_blank(self):
        with self.assertRaises(ValueError):
            emotion_detector('  ')

    @patch('EmotionDetection.emotion_detection.get_classifier')
    def test_scores(self, classifier):
        classifier.return_value.return_value = [
            {'label': label, 'score': .7 if label == 'joy' else .05}
            for label in EMOTIONS
        ]
        result = emotion_detector('Great product')
        self.assertEqual(result['dominant_emotion'], 'joy')
        self.assertEqual(set(result) - {'dominant_emotion'}, set(EMOTIONS))
        classifier.return_value.assert_called_once_with('Great product', top_k=None, truncation=True)

    @patch('EmotionDetection.emotion_detection.get_classifier')
    def test_unexpected_labels(self, classifier):
        classifier.return_value.return_value = [{'label': 'unknown', 'score': 1.0}]
        with self.assertRaises(RuntimeError):
            emotion_detector('Example')


if __name__ == '__main__':
    unittest.main()
