from types import SimpleNamespace
from app.services.career_advisor import generate_career_advice


def test_deterministic_career_advice_includes_retrieved_knowledge(monkeypatch):
    monkeypatch.setenv("AI_PROVIDER", "deterministic")
    user = SimpleNamespace(
        full_name="Test Student", target_role="Backend Developer",
        skills="Python, FastAPI", career_goal="Get a backend role",
        institution_name="Example University", experience_years=0,
        target_industry="Technology"
    )
    response = generate_career_advice(user, "How should I prepare for technical interviews?")
    assert "Interview" in response or "interview" in response
    assert "Retrieved Career Knowledge" in response
    assert "interview-preparation" in response
