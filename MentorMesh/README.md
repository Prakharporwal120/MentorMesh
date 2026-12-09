<div align="center">

# ✨ MentorMesh AI

### Discover Your Potential. Connect with Opportunity.

**An AI-assisted career, mentorship & opportunity ecosystem — built to turn skills into meaningful connections.**

<p align="center"><img src="assets/mentormesh-3d-ecosystem.svg" alt="MentorMesh AI isometric ecosystem illustration" width="100%"></p>

<p align="center"><em>Explore the ecosystem map below — a visual overview of how people, skills and opportunities connect.</em></p>

<p>
  <a href="https://mentormesh-ai-web.onrender.com"><img src="https://img.shields.io/badge/🌐_Live_Demo-Visit_MentorMesh-7C3AED?style=for-the-badge" alt="Live Demo"></a>
  <a href="https://mentormesh-ai-api.onrender.com/docs"><img src="https://img.shields.io/badge/📘_API-Swagger_Docs-16A34A?style=for-the-badge" alt="API Docs"></a>
  <a href="https://github.com/prakriti-02/MentorMesh"><img src="https://img.shields.io/badge/GitHub-Personal_Fork-181717?style=for-the-badge&logo=github" alt="GitHub"></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Frontend-React_19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square&logo=fastapi" alt="FastAPI">
  <img src="https://img.shields.io/badge/Language-Python_＋_JavaScript-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python and JavaScript">
  <img src="https://img.shields.io/badge/AI-TF--IDF_Retrieval-8B5CF6?style=flat-square" alt="TF-IDF retrieval">
  <img src="https://img.shields.io/badge/Deployment-Render-46E3B7?style=flat-square&logo=render&logoColor=black" alt="Render">
</p>

---

### 🚀 Live Environment

| 🌍 Application | 🔗 Open |
|:---|:---|
| **MentorMesh Web App** | [mentormesh-ai-web.onrender.com](https://mentormesh-ai-web.onrender.com) |
| **Backend API** | [mentormesh-ai-api.onrender.com](https://mentormesh-ai-api.onrender.com) |
| **Interactive API Docs** | [Swagger UI ↗](https://mentormesh-ai-api.onrender.com/docs) |

<sub>Hosted on Render's free tier. The backend may need a short warm-up after an idle period.</sub>

</div>

---

## 🧭 Navigate

[![Project](https://img.shields.io/badge/PROJECT-MentorMesh-6D5EF5?style=for-the-badge)](https://github.com/prakriti-02/MentorMesh) [![Live](https://img.shields.io/badge/STATUS-Live%20Demo-16A34A?style=for-the-badge)](https://mentormesh-ai-web.onrender.com) [![Docs](https://img.shields.io/badge/API-Swagger-0284C7?style=for-the-badge)](https://mentormesh-ai-api.onrender.com/docs)

- [💡 What is MentorMesh?](#-what-is-mentormesh)
- [🤝 Project Story & Contributions](#-project-story--contributions)
- [🌟 Platform Highlights](#-platform-highlights)
- [🧠 AI & Matching Approach](#-ai--matching-approach)
- [🛠️ Technology Stack](#️-technology-stack)
- [🏛️ Architecture](#️-architecture-at-a-glance)
- [⚡ Run Locally](#-run-locally)
- [🧪 Tests](#-tests)
- [📚 Documentation](#-documentation)
- [🔐 Security & Current Limitations](#-security--current-limitations)
- [🗺️ Future Scope](#️-future-scope)

---

## 💡 What is MentorMesh?

MentorMesh is a collaborative career-development and opportunity platform designed to bring students, job seekers, alumni, mentors, recruiters, startup founders, and educational institutions into one connected ecosystem.

Instead of treating career growth as just another job-board search, MentorMesh combines:

- 🎯 **Opportunity discovery** — explore internships, jobs, freelance roles, hackathons and collaborations.
- 🧑‍🏫 **Mentorship** — discover alumni and request structured guidance.
- 🧩 **Skill intelligence** — understand skill matches and identify gaps.
- 🤝 **Team formation** — connect with people who complement your skills.
- 🧭 **Career direction** — turn goals into actionable learning roadmaps.
- 🛡️ **Trust awareness** — surface suspicious recruitment signals and support community reporting.

The product direction is built around one idea: **make career opportunities more discoverable, explainable and actionable.**

---

## 🤝 Project Story & Contributions

MentorMesh started as a **group project**. The original project established the product foundation, core workflows and the wider platform vision. This repository is a personal fork where additional engineering improvements have been developed, tested, documented and deployed independently.

The intention is to build on the original team's work, preserve its context and make additional contributions traceable — not to present the original foundation as a solo creation.

### 🧱 Original project foundation

The original MentorMesh work established the broader platform, including:

- Opportunity discovery and application workflows.
- Alumni directory and mentorship requests.
- Startup and teammate collaboration features.
- Skill-gap analysis and learning roadmaps.
- Recruiter, college and administration dashboards.
- Trust, safety and role-based access concepts.
- React frontend and FastAPI backend foundation.

### ⚙️ Additional work in this fork

| Area | Improvements |
|:---|:---|
| 🧠 Career AI | Profile-grounded career advisory and lightweight TF-IDF knowledge retrieval |
| 🔎 Matching | Explainable skill and opportunity matching improvements |
| 🔌 AI providers | Optional OpenAI/Gemini provider adapters with deterministic fallback |
| 🐳 Containers | Backend and frontend Dockerfiles, Nginx configuration and Docker Compose |
| 🌐 API integration | Configurable frontend API base URL and marketplace API path correction |
| 🔐 Deployment | CORS configuration for the deployed frontend and backend |
| 🧪 Quality | Additional tests and AI retrieval evaluation coverage |
| 📖 Engineering docs | Architecture notes, upgrade notes, environment examples and README improvements |

> **Contribution note:** This fork contains both the original group-project foundation and additional work developed here. The commit and pull-request history provides the implementation trail.

---

## 🌟 Platform Highlights

<table>
<tr>
<td width="50%" valign="top">

### 🎯 Opportunity Discovery
- Internships, full-time and part-time roles.
- Freelance, research and hackathon opportunities.
- Save opportunities and track application progress.
- Application states from submission to offer or rejection.

</td>
<td width="50%" valign="top">

### 🧑‍🏫 Alumni & Mentorship
- Filterable alumni directory.
- Mentorship requests and discussion topics.
- Contextual outreach-message generation.
- Meeting-link support for accepted requests.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🧠 Skill Gap & Career Roadmaps
- Compare current skills with target roles.
- Identify missing or underrepresented skills.
- Generate sequenced learning milestones.
- Track progress toward career goals.

</td>
<td width="50%" valign="top">

### 🤝 Teammate & Co-founder Finder
- Discover collaborators for startup ideas.
- Match complementary technical and business skills.
- Publish collaboration requirements.
- Manage join requests.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🚀 Startup Validation Lab
- Structure an idea and target problem.
- Explore customer and competitor hypotheses.
- Prioritize MVP features.
- Create an actionable early-stage plan.

</td>
<td width="50%" valign="top">

### 🛡️ Trust & Safety
- Flag suspicious recruitment language.
- Highlight upfront-fee and deposit warning signs.
- Support community incident reporting.
- Provide moderation workflows and trust indicators.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🧑‍💼 Recruiter & College Dashboards
- Manage opportunities and applicants.
- Review candidate skills and portfolios.
- View institutional skill and readiness insights.
- Apply role-based access controls.

</td>
<td width="50%" valign="top">

### 💬 AI Career Assistant
- Career guidance grounded in profile context.
- Interview preparation and portfolio suggestions.
- Learning plans and target-role guidance.
- Conversation history support.

</td>
</tr>
</table>

### 💳 Mentorship Marketplace

The project also includes a paid-mentorship marketplace workflow:

- Mentors can publish and deactivate offerings.
- Students can browse offerings and create bookings.
- A configurable platform commission model is included (default: 20%).
- Demo booking/payment records track booking and payout states.

**Important:** The current payment flow is for demonstration and testing. It does not process real payments or transfer money to mentors.

---

## 🧠 AI & Matching Approach

MentorMesh combines explainable algorithms with optional language-model integrations.

### Current retrieval design

- Uses **TF-IDF vectorization and cosine similarity** over a curated local knowledge base.
- Retrieves relevant context for profile-grounded career guidance.
- Includes a retrieval evaluation test suite.
- Does **not** currently claim neural embeddings or a hosted vector database.

### Provider configuration

| Mode | Behaviour |
|:---|:---|
| `deterministic` | Default predictable fallback; does not require an external LLM key |
| `openai` | Optional OpenAI-backed generation when configured |
| `gemini` | Optional Gemini-backed generation when configured |
| `auto` | Selects an available configured provider |

The deployed application currently uses **`AI_PROVIDER=deterministic`**. Optional provider adapters are present in the codebase, but live third-party LLM responses require valid API credentials and configuration.

### Explainable matching

Matching logic is designed to make recommendations easier to understand by surfacing matched skills, missing skills and human-readable reasons. Scores are heuristic indicators based on available profile and opportunity data — not guarantees of hiring outcomes.

---

## 🛠️ Technology Stack

<div align="center">

| Layer | Tools & Technologies |
|:---|:---|
| 🎨 Frontend | ![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white) · React Router · JavaScript · CSS |
| ⚡ Backend | ![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-API-009688?logo=fastapi&logoColor=white) · Uvicorn |
| 🗃️ Data | ![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-ORM-D71F00?logo=sqlalchemy&logoColor=white) · SQLite (local) · PostgreSQL-compatible configuration |
| 🔐 Security | JWT authentication · PBKDF2 password hashing · Role-based access |
| 🧠 AI | TF-IDF · Cosine Similarity · Optional OpenAI/Gemini adapters |
| 🧪 Testing | ![Pytest](https://img.shields.io/badge/Pytest-Tests-0A9EDC?logo=pytest&logoColor=white) · Vitest |
| 🐳 DevOps | ![Docker](https://img.shields.io/badge/Docker-Containers-2496ED?logo=docker&logoColor=white) · Docker Compose · Nginx |
| ☁️ Hosting | ![Render](https://img.shields.io/badge/Render-Cloud-46E3B7?logo=render&logoColor=black) |

</div>

---

## 🏛️ System Architecture

<div align="center">

### 🧊 The MentorMesh Engine — Layered Architecture

<img src="assets/mentormesh-architecture.svg" alt="MentorMesh full-stack architecture diagram" width="100%">

</div>


> **Layered architecture:** the React client communicates with FastAPI over REST. The backend coordinates authentication, domain services, persistence and the AI/matching layer.

```mermaid
flowchart TB
    U[Student / Mentor / Recruiter] --> UI[React 19 + Vite Frontend]
    UI -->|HTTPS / REST JSON| API[FastAPI Application]
    API --> AUTH[Authentication & RBAC]
    API --> ROUTES[API Routers]
    ROUTES --> SERVICES[Domain Services]
    SERVICES --> DB[(SQLAlchemy Data Layer)]
    SERVICES --> MATCH[Skill Matching & Recommendations]
    SERVICES --> RAG[TF-IDF Retrieval / Career Assistant]
    RAG -. optional configured provider .-> LLM[OpenAI / Gemini Adapter]
    DB --> SQLITE[(Configured Database)]
    classDef client fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef backend fill:#ede9fe,stroke:#7c3aed,color:#2e1065
    classDef ai fill:#ccfbf1,stroke:#0f766e,color:#134e4a
    classDef data fill:#ffedd5,stroke:#c2410c,color:#431407
    class UI client
    class API,AUTH,ROUTES,SERVICES backend
    class MATCH,RAG,LLM ai
    class DB,SQLITE data
```

### 🔄 Core user journey

<div align="center">

<img src="assets/mentormesh-user-flow.svg" alt="MentorMesh user journey flowchart" width="100%">

</div>


```mermaid
flowchart LR
    A([Create account / Sign in]) --> B[Complete profile & skills]
    B --> C{Choose a goal}
    C --> D[Find opportunities]
    C --> E[Connect with mentors]
    C --> F[Explore career roadmap]
    C --> G[Find teammates]
    D --> H[Save / Apply / Track]
    E --> I[Request mentorship]
    F --> J[Build missing skills]
    G --> K[Collaborate on an idea]
    H --> L([Review progress])
    I --> L
    J --> L
    K --> L
```

### 🧠 AI recommendation flow


```mermaid
flowchart TD
    P[Profile, skills or career question] --> Q[Normalize input]
    Q --> R[Retrieve relevant knowledge with TF-IDF]
    R --> S[Calculate similarity / matching signals]
    S --> T[Prepare explainable context]
    T --> V{LLM provider configured?}
    V -->|No| W[Deterministic response]
    V -->|Yes| X[Configured provider adapter]
    W --> Y[Career guidance + reasons]
    X --> Y
```

<sub>Diagrams describe the intended application flow and current code-level components; optional provider calls depend on environment configuration.</sub>

### Repository layout

```text
MentorMesh/
├── backend/
│   ├── app/
│   │   ├── routers/          # REST API route modules
│   │   ├── services/         # Matching, AI and business logic
│   │   ├── main.py           # FastAPI application entry point
│   │   ├── config.py         # Environment and CORS configuration
│   │   ├── models.py         # SQLAlchemy models
│   │   └── schemas.py        # Pydantic schemas
│   ├── tests/                # Backend test suite
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Application screens
│   │   ├── services/         # API client
│   │   └── styles/           # Theme and global styles
│   ├── Dockerfile
│   └── nginx.conf
├── docs/                     # Product and engineering documentation
├── docker-compose.yml
└── README.md
```

---

## ⚡ Run Locally

### Prerequisites

- Python 3.10+
- Node.js 18+
- npm
- Git

### 1️⃣ Clone the repository

```bash
git clone https://github.com/prakriti-02/MentorMesh.git
cd MentorMesh/MentorMesh
```

### 2️⃣ Start the backend

Open a terminal:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Create your local environment file using the example:

```powershell
Copy-Item .env.example .env
```

Review `backend/.env` and set a strong local `JWT_SECRET`. Then run:

```powershell
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

Backend: [http://127.0.0.1:8000](http://127.0.0.1:8000)  
API docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### 3️⃣ Start the frontend

Open a **second terminal**:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually [http://localhost:5173](http://localhost:5173)).

### 🐳 Alternative: Docker Compose

From the project root:

```bash
cp backend/.env.example backend/.env
# Edit backend/.env and set a strong JWT_SECRET.
docker compose up --build
```

The frontend is served through the configured container setup; the API is available on port 8000. Check the Docker Compose configuration for the exact local port mappings.

---

## 🧪 Tests

Run backend tests:

```bash
cd backend
python -m pytest
```

Run frontend tests:

```bash
cd frontend
npm test
```

Run the frontend production build:

```bash
npm run build
```

Run the AI retrieval/provider evaluation tests:

```bash
cd backend
python -m pytest tests/test_rag_retriever.py tests/test_ai_evaluation.py tests/test_llm_provider.py
```

Test results can change as the code evolves; run the commands above on the current checkout for an up-to-date result.

---

## 📚 Documentation

Explore the `docs/` directory for deeper technical and product context. Key documents include:

- 📄 [Product Requirements](docs/PRODUCT_REQUIREMENTS.md)
- 🏛️ [System Architecture](docs/ARCHITECTURE.md)
- 🗃️ [Database Schema](docs/DATABASE_SCHEMA.md)
- 🔌 [API Guide](docs/API_GUIDE.md)
- 📊 [Business Model](docs/BUSINESS_MODEL.md)
- 🎬 [Demo Script](docs/DEMO_SCRIPT.md)
- 🧪 [Test Report](docs/TEST_REPORT.md)
- 🗺️ [Project Roadmap](docs/ROADMAP.md)
- 📝 [Upgrade Notes](MentorMesh/UPGRADE_NOTES.md)

---

## 🔐 Security & Current Limitations

- **Demo data:** Seeded profiles, mentors, companies and opportunities may be fictional test data; they should not be treated as verified real-world listings.
- **AI output:** Career suggestions and match scores are guidance aids, not hiring decisions or guarantees.
- **Secrets:** Never commit `.env`, API keys or production credentials. Use strong secrets in deployed environments.
- **Payments:** Marketplace payment flow is currently demonstrative; connect and verify a real payment provider before handling money.
- **Database persistence:** The deployed backend currently uses its configured default SQLite storage. On an ephemeral hosting filesystem, data may not survive restarts or redeployments; durable production use requires persistent storage or a managed database.
- **LLM availability:** The live deployment uses deterministic mode unless a third-party provider is explicitly configured.

---

## 🧬 Product Experience Map

| Experience | What users can do | Outcome |
|:--|:--|:--|
| 🎯 Discover | Explore roles, internships and projects | Find relevant opportunities |
| 🧑‍🏫 Connect | Reach mentors and alumni | Get guidance and perspective |
| 🧠 Understand | Review skill matches and gaps | Make informed career decisions |
| 🗺️ Progress | Follow learning milestones | Build job-relevant skills |
| 🤝 Collaborate | Find teammates and startup partners | Turn ideas into projects |
| 🛡️ Stay aware | Review trust signals and report concerns | Make safer opportunity decisions |

---

## 🔎 Project Keywords

`AI Career Assistant` · `Mentorship Platform` · `Career Development` · `Skill Gap Analysis` · `Explainable Matching` · `TF-IDF Retrieval` · `RAG-style Retrieval` · `Opportunity Discovery` · `Alumni Networking` · `Team Formation` · `Startup Collaboration` · `FastAPI` · `React` · `Python` · `Docker` · `Render Deployment` · `JWT Authentication` · `REST API` · `Student Career Platform`

---

## 🗺️ Future Scope

- 🔗 Durable managed database and migration workflow.
- 💳 Verified payment gateway, webhook, refund and payout integration.
- 🧠 Optional embedding-based retrieval and richer evaluation.
- 🛡️ Stronger opportunity verification and moderation workflows.
- 📈 Expanded analytics, accessibility and end-to-end testing.
- 🚀 Further deployment automation and operational monitoring.

---

<div align="center">

### 🌱 Built to connect skills, people and possibilities.

**MentorMesh AI** · Collaborative foundation + independent engineering enhancements

[🌐 Live Demo](https://mentormesh-ai-web.onrender.com) · [📘 API Docs](https://mentormesh-ai-api.onrender.com/docs) · [💻 GitHub Repository](https://github.com/prakriti-02/MentorMesh)

<sub>If you explore the project, feedback and suggestions are welcome.</sub>

</div>
