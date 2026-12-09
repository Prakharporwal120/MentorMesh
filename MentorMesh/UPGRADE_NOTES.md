# MentorMesh AI Platform Upgrade — Change Notes

## Implemented

- Added `backend/app/services/rag_retriever.py`: transparent TF-IDF/cosine retrieval over a small local career knowledge base, including ranked source IDs, scores, and matched terms.
- Connected retrieval to the Career Assistant. Retrieved knowledge is passed to an optional LLM and cited as short source snippets in deterministic fallback answers.
- Replaced the placeholder LLM provider with optional OpenAI Chat Completions and Gemini `generateContent` adapters. Provider errors safely fall back; startup analysis keeps its existing structured-dictionary contract.
- Added `semantic_matcher.py` and an explainable 8-point profile-to-opportunity TF-IDF relevance signal. Career-goal alignment was adjusted from 20 to 12 points so the total remains 100. This is local TF-IDF similarity, not a neural embedding model.
- Added `ai_evaluation.py` and tests for retrieval relevance.
- Added backend/frontend Dockerfiles, Nginx SPA/API proxy configuration, Docker Compose, and Docker ignore files.
- Updated README and architecture documentation.
- Fixed the source branch's broken import of a `marketplace` router that was not present in the supplied ZIP. The marketplace router itself is still absent from this source snapshot, so no marketplace endpoints are added by this upgrade.

## Validation

- Backend Python compile check: passed.
- Backend pytest suite: **50 passed**.
- Frontend production build: not run because `frontend/node_modules` was not included in the uploaded ZIP.
- Docker image build: not run because Docker is not installed in the build environment.

## Changed/new files

- `backend/app/main.py`
- `backend/app/services/career_advisor.py`
- `backend/app/services/llm_provider.py`
- `backend/app/services/matching_engine.py`
- `backend/app/services/rag_retriever.py` (new; correct package path)
- `backend/app/services/semantic_matcher.py` (new)
- `backend/app/services/ai_evaluation.py` (new)
- `backend/.env.example`
- `backend/Dockerfile` (new)
- `backend/.dockerignore` (new)
- `backend/tests/test_rag_retriever.py` (new)
- `backend/tests/test_llm_provider.py` (new)
- `backend/tests/test_semantic_matcher.py` (new)
- `backend/tests/test_ai_evaluation.py` (new)
- `backend/tests/test_career_advisor_rag.py` (new)
- `frontend/Dockerfile` (new)
- `frontend/nginx.conf` (new)
- `frontend/.dockerignore` (new)
- `docker-compose.yml` (new)
- `README.md`
- `docs/ARCHITECTURE.md`

## Important setup

Create `backend/.env` from `backend/.env.example` before running Docker Compose. Replace the development `JWT_SECRET` before exposing the app. Set `AI_PROVIDER=auto` and provide `OPENAI_API_KEY` or `GEMINI_API_KEY` to enable external generation; without a key the deterministic assistant still works.
