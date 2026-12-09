from app.services.rag_retriever import retrieve_career_context

def test_retriever_ranks_interview_knowledge_first():
    results = retrieve_career_context("How should I prepare for technical interviews and DBMS?")
    assert results
    assert results[0]["id"] == "interview-preparation"
    assert results[0]["score"] > 0
    assert "interviews" in results[0]["matched_terms"]

def test_retriever_returns_empty_for_blank_or_nonmatching_query():
    assert retrieve_career_context("   ") == []
    assert retrieve_career_context("zzzxxyy qqqvvv") == []

def test_retriever_respects_top_k():
    assert len(retrieve_career_context("career skills interview portfolio", top_k=2)) <= 2
    assert retrieve_career_context("career skills", top_k=0) == []
