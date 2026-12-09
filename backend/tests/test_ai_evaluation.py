from app.services.ai_evaluation import evaluate_retrieval

def test_retrieval_evaluation_cases():
    report = evaluate_retrieval(top_k=3)
    assert report["passed"] is True
    assert report["score"] == 1.0
