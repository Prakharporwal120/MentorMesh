from app.services.llm_provider import LLMProvider

def test_provider_defaults_to_deterministic_without_keys(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    monkeypatch.setenv("AI_PROVIDER", "auto")
    provider = LLMProvider()
    assert provider.is_external_available() is False
    assert provider.generate_text("system", "hello") is None

def test_deterministic_mode_ignores_available_keys(monkeypatch):
    monkeypatch.setenv("OPENAI_API_KEY", "test-key")
    monkeypatch.setenv("AI_PROVIDER", "deterministic")
    provider = LLMProvider()
    assert provider.is_external_available() is False


def test_startup_analysis_preserves_structured_dict_contract(monkeypatch):
    import json
    provider = LLMProvider()
    expected = {"title": "Demo", "metadata": {}, "sections": {}}
    monkeypatch.setattr(provider, "generate_text", lambda system, prompt: json.dumps(expected))
    assert provider.analyze_startup_idea({"title": "Demo"}) == expected


def test_startup_analysis_rejects_non_json_provider_output(monkeypatch):
    provider = LLMProvider()
    monkeypatch.setattr(provider, "generate_text", lambda system, prompt: "not json")
    assert provider.analyze_startup_idea({"title": "Demo"}) is None
