"""Retrieval layer for the MentorMesh career assistant.

This is a transparent, dependency-free TF-IDF retriever over curated career
knowledge. It is a local RAG retrieval component, not a neural embedding model.
"""
from __future__ import annotations

import math
import re
from collections import Counter
from typing import Any

CAREER_KNOWLEDGE: list[dict[str, str]] = [
    {"id": "skill-roadmap", "title": "Skill gap analysis and learning roadmaps", "source": "career_knowledge",
     "content": "Compare a learner's current skills with requirements for a target role. Prioritize missing skills by importance and build a practical roadmap with fundamentals, hands-on projects, practice tasks, and measurable milestones. Software foundations include programming, data structures, databases, APIs, testing, version control, and deployment."},
    {"id": "interview-preparation", "title": "Technical interview preparation", "source": "career_knowledge",
     "content": "Prepare for technical interviews through core subject revision, problem solving, project explanations, and mock interviews. Practice data structures, algorithms, object-oriented programming, DBMS, operating systems, and computer networks. Explain architecture, personal contributions, technical decisions, trade-offs, and lessons learned."},
    {"id": "portfolio-evidence", "title": "Projects and portfolio development", "source": "career_knowledge",
     "content": "A strong portfolio demonstrates practical skills through working projects. Include a problem statement, architecture, technology stack, setup instructions, screenshots or a demo, testing information, and honest contribution details. Prefer projects that solve practical problems and explain implementation decisions."},
    {"id": "networking", "title": "Professional networking and outreach", "source": "career_knowledge",
     "content": "Professional outreach should be concise, respectful, and relevant. Introduce yourself, mention the specific role or area of interest, highlight relevant skills or projects, and make a clear request. Personalize messages instead of sending generic mass messages. Maintain an updated professional profile and portfolio."},
    {"id": "job-search-safety", "title": "Job search and internship safety", "source": "career_knowledge",
     "content": "Verify an employer through its official website, company email domain, public business information, and independently confirmed recruiter details. Be cautious if someone demands payment for selection, training, equipment, or an offer letter. Never share passwords, OTPs, or sensitive financial information. Verify documents and joining instructions through official channels."},
    {"id": "deployment-reliability", "title": "Application deployment and reliability", "source": "career_knowledge",
     "content": "Prepare applications for deployment with environment-based configuration, secret management, health checks, structured logs, dependency pinning, automated tests, container images, and clear rollback steps. Never commit API keys or production credentials. Use persistent managed storage for production databases."},
]

_TOKEN_RE = re.compile(r"[a-z0-9+#.]+")
_STOP_WORDS = {"a", "an", "the", "is", "are", "to", "for", "of", "and", "or", "in", "on", "with", "how", "what", "my", "me", "i", "am", "do", "does", "can", "you", "please", "about"}

def _tokens(text: str) -> list[str]:
    return [t for t in _TOKEN_RE.findall(text.lower()) if t not in _STOP_WORDS]

def _tfidf_vectors(query_tokens: list[str], documents: list[list[str]]) -> tuple[dict[str, float], list[dict[str, float]]]:
    """Build small corpus TF-IDF vectors for cosine similarity."""
    n_docs = len(documents) + 1
    doc_freq = Counter(set(tokens) for tokens in [])
    for tokens in documents:
        doc_freq.update(set(tokens))
    doc_freq.update(set(query_tokens))
    def vector(tokens: list[str]) -> dict[str, float]:
        counts = Counter(tokens)
        length = max(len(tokens), 1)
        return {term: (count / length) * (math.log((n_docs + 1) / (doc_freq[term] + 1)) + 1) for term, count in counts.items()}
    return vector(query_tokens), [vector(tokens) for tokens in documents]

def _cosine(left: dict[str, float], right: dict[str, float]) -> float:
    if not left or not right:
        return 0.0
    dot = sum(value * right.get(term, 0.0) for term, value in left.items())
    left_norm = math.sqrt(sum(value * value for value in left.values()))
    right_norm = math.sqrt(sum(value * value for value in right.values()))
    return dot / (left_norm * right_norm) if left_norm and right_norm else 0.0

def retrieve_career_context(query: str, top_k: int = 3) -> list[dict[str, Any]]:
    """Return the most relevant knowledge chunks with explainable relevance."""
    if not isinstance(query, str) or not query.strip() or top_k <= 0:
        return []
    query_tokens = _tokens(query)
    if not query_tokens:
        return []
    doc_tokens = [_tokens(item["title"] + " " + item["content"]) for item in CAREER_KNOWLEDGE]
    query_vector, vectors = _tfidf_vectors(query_tokens, doc_tokens)
    results: list[dict[str, Any]] = []
    query_terms = set(query_tokens)
    for item, tokens, vector in zip(CAREER_KNOWLEDGE, doc_tokens, vectors):
        matched = sorted(query_terms.intersection(tokens))
        score = _cosine(query_vector, vector)
        if score > 0:
            results.append({**item, "score": round(score, 4), "matched_terms": matched})
    results.sort(key=lambda item: item["score"], reverse=True)
    return results[:top_k]
