"""Small deterministic evaluation set for career knowledge retrieval."""
from __future__ import annotations
from typing import Any
from .rag_retriever import retrieve_career_context

EVALUATION_CASES = [
    {"query": "technical interview preparation DBMS and algorithms", "expected_source": "interview-preparation"},
    {"query": "portfolio projects and GitHub proof of skills", "expected_source": "portfolio-evidence"},
    {"query": "upfront payment internship scam recruiter verification", "expected_source": "job-search-safety"},
    {"query": "Docker deployment secrets health checks", "expected_source": "deployment-reliability"},
    {"query": "missing skills learning roadmap target role", "expected_source": "skill-roadmap"},
]

def evaluate_retrieval(top_k: int = 3) -> dict[str, Any]:
    """Return recall@k and per-case details; no external model or network required."""
    details = []
    hits = 0
    for case in EVALUATION_CASES:
        results = retrieve_career_context(case["query"], top_k=top_k)
        retrieved_ids = [item["id"] for item in results]
        hit = case["expected_source"] in retrieved_ids
        hits += int(hit)
        details.append({**case, "retrieved_ids": retrieved_ids, "hit": hit})
    return {"metric": f"recall_at_{top_k}", "score": hits / len(EVALUATION_CASES), "passed": hits == len(EVALUATION_CASES), "cases": details}
