from types import SimpleNamespace
from app.services.semantic_matcher import semantic_similarity
from app.services.matching_engine import score_opportunity

def test_semantic_similarity_rewards_shared_context():
    related = semantic_similarity("python backend api development", "backend python API engineer")
    unrelated = semantic_similarity("python backend api development", "ceramic painting gardening")
    assert related > unrelated
    assert 0 <= related <= 1

def test_opportunity_score_includes_semantic_relevance():
    user = SimpleNamespace(
        skills="Python, FastAPI, SQL", target_role="Backend Developer",
        career_goal="Build backend APIs", headline="Python backend developer",
        bio="Interested in scalable API systems", student_profile=None, alumni_profile=None,
        target_industry="Technology", remote_preference="flexible", location=None
    )
    opportunity = SimpleNamespace(
        required_skills="Python, FastAPI", title="Backend API Intern",
        description="Build Python services and REST APIs", organization_name="Example",
        work_mode="remote", location=None
    )
    result = score_opportunity(user, opportunity)
    assert "semantic_relevance" in result["breakdown"]
    assert 0 <= result["breakdown"]["semantic_relevance"] <= 8
    assert result["match_score"] <= 100
