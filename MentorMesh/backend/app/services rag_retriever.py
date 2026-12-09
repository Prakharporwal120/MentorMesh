"""
Lightweight retrieval layer for MentorMesh Career Assistant.

Retrieves relevant career guidance from a local knowledge base.
This module is dependency-free and can later be extended with embeddings
or a vector database.
"""

import re
from collections import Counter
from typing import Any


CAREER_KNOWLEDGE: list[dict[str, str]] = [
    {
        "id": "skill-roadmap",
        "title": "Skill Gap Analysis and Learning Roadmaps",
        "source": "career_knowledge",
        "content": (
            "Identify the skills required for a target role and compare them "
            "with the skills a learner already has. Prioritize missing skills "
            "by importance. Build a practical roadmap with beginner concepts, "
            "hands-on projects, practice tasks, and measurable milestones. "
            "For software roles, useful foundations include programming, "
            "data structures, databases, APIs, testing, and version control."
        ),
    },
    {
        "id": "interview-preparation",
        "title": "Technical Interview Preparation",
        "source": "career_knowledge",
        "content": (
            "Prepare for technical interviews through core subject revision, "
            "problem solving, project explanations, and mock interviews. "
            "Practice data structures, algorithms, object-oriented programming, "
            "DBMS, operating systems, and computer networks. Explain project "
            "architecture, personal contributions, technical decisions, "
            "challenges, and improvements clearly."
        ),
    },
    {
        "id": "portfolio-evidence",
        "title": "Projects and Portfolio Development",
        "source": "career_knowledge",
        "content": (
            "A strong portfolio should demonstrate real skills through working "
            "projects. Include a clear problem statement, architecture, "
            "technology stack, setup instructions, screenshots or a demo, "
            "testing information, and honest contribution details. Prefer "
            "projects that solve practical problems and explain the decisions "
            "behind their implementation."
        ),
    },
    {
        "id": "networking",
        "title": "Professional Networking and Outreach",
        "source": "career_knowledge",
        "content": (
            "Professional outreach should be concise, respectful, and relevant. "
            "Introduce yourself, mention the specific role or area of interest, "
            "highlight relevant skills or projects, and make a clear request. "
            "Personalize messages instead of sending generic mass messages. "
            "Maintain an updated professional profile and portfolio."
        ),
    },
    {
        "id": "job-search-safety",
        "title": "Job Search and Internship Safety",
        "source": "career_knowledge",
        "content": (
            "Verify an employer through its official website, company email "
            "domain, public business information, and independently confirmed "
            "recruiter details. Be cautious if someone demands payment for "
            "selection, training, equipment, or an offer letter. Never share "
            "passwords, OTPs, or sensitive financial information. Verify "
            "documents and joining instructions through official channels."
        ),
    },
]


def _tokens(text: str) -> list[str]:
    """Normalize text into searchable lowercase tokens."""
    return re.findall(r"[a-z0-9+#.]+", text.lower())


def retrieve_career_context(
    query: str,
    top_k: int = 3,
) -> list[dict[str, Any]]:
    """
    Retrieve the most relevant career knowledge entries for a query.

    Returns ranked entries with relevance scores and matched terms.
    """
    if not isinstance(query, str) or not query.strip():
        return []

    if top_k <= 0:
        return []

    query_tokens = _tokens(query)
    if not query_tokens:
        return []

    query_counts = Counter(query_tokens)
    ranked_results: list[dict[str, Any]] = []

    for document in CAREER_KNOWLEDGE:
        searchable_text = (
            document["title"] + " " + document["content"]
        )
        document_counts = Counter(_tokens(searchable_text))

        matched_terms = sorted(
            token
            for token in query_counts
            if token in document_counts
        )

        if not matched_terms:
            continue

        overlap_score = sum(
            min(query_counts[token], document_counts[token])
            for token in matched_terms
        )

        title_tokens = set(_tokens(document["title"]))
        title_matches = set(query_tokens).intersection(title_tokens)

        score = overlap_score + (2 * len(title_matches))

        ranked_results.append(
            {
                **document,
                "score": round(score / max(len(query_tokens), 1), 4),
                "matched_terms": matched_terms,
            }
        )

    ranked_results.sort(
        key=lambda item: (item["score"], len(item["matched_terms"])),
        reverse=True,
    )

    return ranked_results[:top_k]
