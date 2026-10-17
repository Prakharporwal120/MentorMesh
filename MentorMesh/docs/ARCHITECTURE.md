# MentorMesh AI — System Architecture

**Product Version:** 2.0.0-MVP  
**Architecture Paradigm:** Decoupled Single Page Application (SPA) + High-Performance Asynchronous REST API  

---

## 1. High-Level System Architecture

MentorMesh AI is designed with clean architectural boundaries, separating user presentation, API gateway & authorization, explainable AI heuristics, and transactional persistent storage.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        FRONTEND CLIENT (SPA)                           │
│  React 19 + Vite 8 + React Router 7 + Lucide Icons + Recharts CSS     │
│  State: React Context (AuthContext) + Local Component State            │
└─────────────────────────────────┬──────────────────────────────────────┘
                                  │ HTTPS / JSON REST
                                  ▼
┌────────────────────────────────────────────────────────────────────────┐
│                        BACKEND API GATEWAY                             │
│                      FastAPI (Python 3.10+)                            │
│  ├─ Middleware: CORSMiddleware, Request Context, Exception Handlers    │
│  ├─ Authentication: PBKDF2-HMAC-SHA256 + Signed JWT Bearer Tokens      │
│  └─ Authorization: Role-Based Access Control (RBAC Guard Dependencies) │
└───────┬─────────────────────────┬───────────────────────────────┬──────┘
        │                         │                               │
        ▼                         ▼                               ▼
┌──────────────────┐    ┌─────────────────────┐    ┌─────────────────────┐
│  SERVICE LAYER   │    │    API ROUTERS      │    │ PERSISTENCE LAYER   │
│                  │    │                     │    │                     │
│ 1. Matching      │    │ • /api/auth         │    │ • SQLAlchemy 2.0    │
│    Engine        │    │ • /api/opportunities│    │   ORM Engine        │
│ 2. Startup       │    │ • /api/matching     │    │ • SQLite 3 (Dev)    │
│    Validator     │    │ • /api/teammates    │    │ • PostgreSQL (Prod) │
│ 3. LLM Provider  │    │ • /api/roadmaps     │    │ • Relational        │
│    Abstraction   │    │ • /api/startup-lab  │    │   Constraints &     │
│ 4. Message       │    │ • /api/portfolio    │    │   Indexes           │
│    Generator     │    │ • /api/recruiter    │    └─────────────────────┘
└──────────────────┘    │ • /api/college      │
                        │ • /api/admin        │
                        │ • /api/alumni       │
                        │ • /api/requests     │
                        │ • /api/messages     │
                        │ • /api/users        │
                        └─────────────────────┘
```

---

## 2. Component Breakdown

### 2.1 Frontend Architecture (`frontend/`)
- **Build Tool:** Vite 8.3 for lightning-fast HMR and optimized tree-shaken production bundles.
- **Routing:** React Router v7 with declarative route hierarchy, nested layouts, and `ProtectedRoute` wrappers validating authenticated state and role permissions.
- **State Management:**
  - `AuthContext`: Centralized authentication store managing current user profile, token persistence in `localStorage`, role booleans (`isStudent`, `isRecruiter`, `isFounder`, `isCollegeAdmin`, `isAdmin`), and active demo role switching.
- **Design System:** Custom CSS architecture built with semantic design tokens in `index.css` and `App.css` utilizing deep navy, sky blue accents, accessible contrast ratios, and responsive glassmorphism.
- **Visualization:**
  - `OpportunityGraphVisualizer`: SVG and Canvas-based interactive relationship explorer showing interconnected nodes (User, Opportunity, Skill, Mentor, Project) with interactive filtering and hover states.
  - `ScoreMeter`: Animated radial/linear score gauge rendering explainable 0–100% scores with color-coded confidence thresholds.
  - `Recharts`: Bar, pie, and radar charts for college placement analytics and skill gap visualizations.

### 2.2 Backend Architecture (`backend/app/`)
- **FastAPI Core:** Async ASGI framework delivering high throughput with native Pydantic v2 data validation and automatic OpenAPI/Swagger documentation generation.
- **Application Lifespan:** Managed via `asynccontextmanager` in `main.py`, ensuring automatic database table creation and idempotent seed data population upon startup.
- **Service Layer (`app/services/`):**
  - `matching_engine.py`: Encapsulates Opportunity Graph AI matching heuristics. Calculates multi-signal affinity scores between candidates, opportunities, alumni mentors, and projects.
  - `startup_validator.py`: Contains the 14-section lean startup hypothesis engine that synthesizes customer discovery questions, ICP personas, and MVP roadmaps.
  - `llm_provider.py`: Clean provider abstraction. If external keys (`OPENAI_API_KEY` or `GEMINI_API_KEY`) are present, it enables cloud LLM inference; if absent, it falls back seamlessly to deterministic local synthesis without errors.
  - `message_generator.py`: Generates context-aware cold outreach drafts for 4 distinct tones.

---

## 3. Data Flow & Security Model

### 3.1 Authentication & Authorization Flow
1. **User Login:** Client sends credentials via `POST /api/auth/login`.
2. **Password Verification:** Backend verifies password hash using PBKDF2-HMAC-SHA256 with 100,000 iterations and salt.
3. **Token Issuance:** Backend returns a signed JWT containing user ID (`sub`), role, and expiration timestamp (default: 24 hours).
4. **Subsequent Requests:** Client passes `Authorization: Bearer <token>` in HTTP headers.
5. **Route Protection:** FastAPI dependency `get_current_user` extracts and decodes the token, while role-specific dependencies (`require_recruiter_or_founder`, `require_college_admin`, `require_admin`) enforce strict access control at the controller level.

### 3.2 Matching Flow
```
User Profile (Skills, Goals, Prefs) ──┐
                                     ├──► Matching Engine Heuristic ──► Normalized Score (0-100)
Opportunity Requirements (Skills)   ──┘      (40% Skills, 20% Goals,        + Matched Skills
                                              15% Projects, 10% Industry,   + Missing Skills
                                              10% Mode, 5% Commitment)      + Explainable Reasons
```

---

## 4. Production Deployment Topology

In a production environment, the frontend static assets are hosted on a CDN (e.g., Cloudflare Pages / Vercel), while the FastAPI backend runs inside a containerized Uvicorn ASGI cluster managed by Gunicorn behind an Nginx reverse proxy, backed by a managed PostgreSQL database.
