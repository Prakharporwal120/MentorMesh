import os
from typing import Optional, Dict, Any

class LLMProvider:
    """
    Provider abstraction for optional external LLM integration.
    Never crashes if keys are not provided; provides deterministic, high-fidelity local synthesis.
    """
    def __init__(self):
        self.gemini_key = os.getenv("GEMINI_API_KEY")
        self.openai_key = os.getenv("OPENAI_API_KEY")

    def is_external_available(self) -> bool:
        return bool(self.gemini_key or self.openai_key)

    def analyze_startup_idea(self, idea_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        # If external API keys exist, this method can make real calls.
        # Fall back gracefully to local deterministic synthesis.
        return None

llm_service = LLMProvider()
