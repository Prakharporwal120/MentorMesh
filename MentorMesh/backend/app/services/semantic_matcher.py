"""Explainable TF-IDF text similarity for profile-to-opportunity relevance.

This lightweight local matcher is a semantic-style relevance signal, not a
neural embedding model. It requires no external service or model download.
"""
from __future__ import annotations
import math
import re
from collections import Counter

_STOP = {"a", "an", "the", "and", "or", "to", "for", "of", "in", "on", "with", "is", "are", "be", "as", "at", "by", "from", "your", "you", "we", "our"}
_TOKEN = re.compile(r"[a-z0-9+#.]+")

def _tokens(text: str) -> list[str]:
    return [token for token in _TOKEN.findall((text or "").lower()) if token not in _STOP and len(token) > 1]

def semantic_similarity(left_text: str, right_text: str) -> float:
    """Return cosine similarity in [0, 1], weighted by pairwise TF-IDF."""
    left, right = _tokens(left_text), _tokens(right_text)
    if not left or not right:
        return 0.0
    df = Counter(set(left))
    df.update(set(right))
    n_docs = 2
    def vector(tokens: list[str]) -> dict[str, float]:
        counts = Counter(tokens)
        size = len(tokens)
        return {term: (count / size) * (math.log((n_docs + 1) / (df[term] + 1)) + 1) for term, count in counts.items()}
    a, b = vector(left), vector(right)
    dot = sum(value * b.get(term, 0.0) for term, value in a.items())
    norm_a = math.sqrt(sum(value * value for value in a.values()))
    norm_b = math.sqrt(sum(value * value for value in b.values()))
    return max(0.0, min(1.0, dot / (norm_a * norm_b))) if norm_a and norm_b else 0.0
