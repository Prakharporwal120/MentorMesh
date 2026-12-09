"""Optional OpenAI/Gemini text generation with safe deterministic fallback."""
from __future__ import annotations

import json
import os
from typing import Any, Optional

import httpx

class LLMProvider:
    def __init__(self) -> None:
        self.timeout_seconds = float(os.getenv("AI_REQUEST_TIMEOUT_SECONDS", "20"))

    def _provider(self) -> str:
        configured = os.getenv("AI_PROVIDER", "auto").strip().lower()
        if configured in {"openai", "gemini", "deterministic"}:
            return configured
        if os.getenv("OPENAI_API_KEY"):
            return "openai"
        if os.getenv("GEMINI_API_KEY"):
            return "gemini"
        return "deterministic"

    def is_external_available(self) -> bool:
        provider = self._provider()
        return (provider == "openai" and bool(os.getenv("OPENAI_API_KEY"))) or (provider == "gemini" and bool(os.getenv("GEMINI_API_KEY")))

    def generate_text(self, system_prompt: str, user_prompt: str) -> Optional[str]:
        """Generate text from a configured provider; return None on safe fallback."""
        provider = self._provider()
        try:
            with httpx.Client(timeout=self.timeout_seconds) as client:
                if provider == "openai" and os.getenv("OPENAI_API_KEY"):
                    response = client.post(
                        os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1/chat/completions"),
                        headers={"Authorization": f"Bearer {os.environ['OPENAI_API_KEY']}", "Content-Type": "application/json"},
                        json={"model": os.getenv("OPENAI_MODEL", "gpt-4o-mini"), "temperature": 0.3, "messages": [{"role": "system", "content": system_prompt}, {"role": "user", "content": user_prompt}]},
                    )
                    response.raise_for_status()
                    content = response.json()["choices"][0]["message"]["content"]
                    return content.strip() if isinstance(content, str) and content.strip() else None
                if provider == "gemini" and os.getenv("GEMINI_API_KEY"):
                    model = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")
                    response = client.post(
                        f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                        params={"key": os.environ["GEMINI_API_KEY"]},
                        json={"systemInstruction": {"parts": [{"text": system_prompt}]}, "contents": [{"role": "user", "parts": [{"text": user_prompt}]}], "generationConfig": {"temperature": 0.3}},
                    )
                    response.raise_for_status()
                    parts = response.json().get("candidates", [{}])[0].get("content", {}).get("parts", [])
                    content = "\n".join(part.get("text", "") for part in parts)
                    return content.strip() if content.strip() else None
        except (httpx.HTTPError, KeyError, IndexError, TypeError, ValueError):
            return None
        return None

    def analyze_startup_idea(self, idea_data: dict[str, Any]) -> Optional[dict[str, Any]]:
        """Return a structured startup report, preserving the existing service contract."""
        generated = self.generate_text(
            "You are a practical startup advisor. Return only a valid JSON object with "
            "the keys title, metadata, and sections. Be specific and honest about assumptions.",
            json.dumps(idea_data, ensure_ascii=False),
        )
        if not generated:
            return None
        try:
            parsed = json.loads(generated)
        except (json.JSONDecodeError, TypeError):
            return None
        return parsed if isinstance(parsed, dict) else None

llm_service = LLMProvider()
