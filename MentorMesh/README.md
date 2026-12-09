# MentorMesh AI

> **Tagline:** Discover Your Potential. Connect with Opportunity.  
> **Ecosystem:** AI-Powered Talent Discovery, Career Development, Startup Collaboration & Opportunity Intelligence

MentorMesh AI transforms the traditional, fragmented job board and college placement model into an explainable, relationship-driven ecosystem. Powered by the **Opportunity Graph AI™**, it connects students, skilled job seekers, startup founders, alumni mentors, recruiters, and educational institutions through transparent, skill-based matching and actionable career roadmaps.


## 🚀 Live Demo & Deployment

Explore the deployed MentorMesh application:

| Component | Link |
|---|---|
| **Live Frontend** | [https://mentormesh-ai-web.onrender.com](https://mentormesh-ai-web.onrender.com) |
| **Backend API** | [https://mentormesh-ai-api.onrender.com](https://mentormesh-ai-api.onrender.com) |
| **Interactive API Documentation** | [Swagger UI](https://mentormesh-ai-api.onrender.com/docs) |

**Deployment:** Frontend and backend are hosted on Render's free tier. The backend may take a little time to respond after an idle period because free instances can spin down.

> **Current AI mode:** The deployed app is configured to use the deterministic provider by default. The codebase includes optional OpenAI/Gemini provider adapters, but live third-party LLM responses require the relevant API key and configuration. The career and matching features should not be described as using a live LLM unless that integration is configured.

---

## 🤝 Project Background & Contributions

MentorMesh began as a collaborative group project. The original project foundation includes the opportunity discovery and application workflow, alumni mentorship network, startup/team collaboration tools, skill-gap roadmaps, recruiter and college dashboards, trust-and-safety concepts, and the core React + FastAPI architecture.

This repository is a personal fork used to independently develop, test, document, and deploy additional improvements while keeping the original project history intact. The enhancements in this fork build on the original MentorMesh work rather than replacing its contribution.

### Additional engineering work in this fork

- Added a profile-grounded AI career-advisory service with a lightweight TF-IDF retrieval approach (RAG-style retrieval; not a neural-embedding vector database).
- Added optional provider adapters for OpenAI and Gemini, with deterministic mode available as the default fallback.
- Improved explainable skill/opportunity matching and related backend service organization.
- Added backend and frontend Docker configuration, including a frontend Nginx configuration.
- Added and updated architecture and upgrade documentation, environment examples, and tests.
- Improved frontend API configuration through `VITE_API_BASE_URL`, corrected marketplace API path handling, and updated CORS configuration for the deployed frontend.

The original project's modules and the additional work above are documented separately in the codebase so that the project's evolution remains clear.

---


---

## 🌟 Core Modules & Differentiators

### 1. Opportunity Graph AI™ & Explainable Matching
- **Multi-Signal Heuristic Scoring:** Combines Required Skill Overlap (40%), Career Goal Alignment (12%), TF-IDF Profile-to-Opportunity Relevance (8%), Project Experience (15%), Industry Interest (10%), Work Mode Preference (10%), and Availability (5%).
- **100% Explainable Breakdown:** Displays exact matched skills, missing skills, category weight points, and human-readable reasons behind every recommendation.
- **Interactive Relationship Graph:** Visual SVG/Canvas relationship explorer linking People, Skills, Opportunities, Mentors, and Teams with interactive filtering.

### 2. Opportunity Discovery & Application Pipeline
- **Multi-Type Opportunities:** Internships, Full-Time Roles, Part-Time, Freelance, Startup Collaboration, Hackathons, and Research.
- **Full Application Lifecycle:** Instant profile snapshot applications with statuses (`submitted`, `under_review`, `shortlisted`, `interview_scheduled`, `offered`, `rejected`, `withdrawn`).
- **Saved Opportunities:** 1-click bookmarking for tracking prospective roles.

### 3. Alumni & Mentorship Module (MentorMesh Core)
- **Verified Alumni Directory:** Filterable by department, industry, graduation year, and mentorship availability.
- **AI Cold Outreach Generator:** Creates contextual introductory messages across 4 distinct tones (*Professional*, *Enthusiastic*, *Casual & Warm*, *Concise*).
- **Structured Mentorship Workflow:** Targeted discussion inquiries (*System Design*, *Mock Interview*, *Resume Review*) with mentor acceptance notes and Google Meet / Zoom links.

### 4. Teammate & Co-Founder Finder
- **Startup Collaboration Initiatives:** Post ideas, problems to solve, required skills, and weekly time commitments.
- **Complementary Matching:** Surfaces potential co-founders with complementary technical or business capabilities.
- **Join Request Workflow:** Direct applicant management for startup project leads.

### 5. Skill-Gap Analyzer & Actionable Learning Roadmaps
- **Target Role Benchmarking:** Compares self-reported skills against market requirements.
- **Automated Roadmap Generator:** Generates sequenced milestones with priority rankings, estimated study hours, practical portfolio projects, and curated learning objectives.
- **Progress Tracking:** Interactive milestone completion checkboxes that update overall completion percentages in real time.

### 6. Idea-to-Startup Validation Lab
- **Structured Idea Workspace:** Ingests problem statements, proposed solutions, target geography, industry, and budget constraints.
- **14-Section Lean Strategy Report:** Synthesizes ICP personas, problem-solution fit hypotheses, competitor alternatives, customer discovery interview questions, MVP feature prioritization (Must/Nice/Omit), and a 30-day execution plan.
- **Local / Cloud LLM Support:** High-fidelity deterministic rules out of the box, with zero crashes if third-party keys are absent.

### 7. Proof-of-Skill Portfolio
- **Practical Evidence Showcase:** Add projects with demonstrated skills, contribution roles, GitHub repositories, and live demo links.

### 8. Recruiter & Startup Hiring Hub
- **Opportunity Creator & Management:** Publish, edit, and close listings.
- **Applicant Pipeline Kanban:** View applicants with explainable match scores, candidate portfolios, and 1-click status transitions.

### 9. College & Placement Command Center
- **Institutional Analytics:** Student skill distribution, cohort readiness index, top in-demand skills, and project participation rates.
- **Tenant Data Isolation:** Ensures institution administrators only access authorized aggregate student data.

### 10. AI Career Chat (Profile-Grounded Advisory)
- **Context-Aware Dialogue:** Converses interactively with students and job seekers, grounded in their verified skills, career goals, projects, and target roles.
- **Actionable Guidance:** Provides 30-day preparation roadmaps, portfolio critique, behavioral/technical interview questions, and startup team suggestions.
- **Session Persistence:** Retains consultation history across sessions with one-click clear support.

### 11. Multidisciplinary Team Skill Map
- **6-Domain Matrix:** Analyzes collective coverage across Frontend, Backend, AI/ML, DevOps, Product/UX, and Business.
- **Overall Readiness Gauge:** Measures startup launch velocity and execution feasibility.
- **Critical Gap Detection:** Highlights missing disciplines and surfaces complementary, verified talent recommendations to close gaps.

### 12. Trust & Safety Layer & Scam Mitigation
- **Automated Scam Scanner:** Real-time text scanner flagging upfront training fees, deposit demands, and fraudulent recruitment patterns.
- **Community Incident Reports:** 1-click reporting modal on opportunities, users, and projects with automatic suspicious pattern detection.
- **Trust Scores & Partner Badges:** Dynamic trust scoring (0-100%) and multi-tier verification badges (*Gold Verified Partner*, *Verified Member*, *Flagged Review*).
- **Admin Moderation Queue:** Centralized moderation interface with report review, scam confirmation, and user permission elevation.

### 13. Platform Administration & Security
- **Server-Side RBAC:** Strict authorization guarding student, recruiter, founder, college admin, and system admin routes.
- **PBKDF2 Password Security:** 100,000 iterations with unique cryptographic salt per user.

---

## 🏗️ Architecture & Technology Stack

```
MentorMesh-AI/
├── backend/
│   ├── app/
│   │   ├── main.py               # FastAPI entry point, lifespan, CORS, and seed trigger
│   │   ├── config.py             # App environment variables & JWT configuration
│   │   ├── database.py           # SQLAlchemy engine & session factory
│   │   ├── models.py             # Relational data models (15 tables)
│   │   ├── schemas.py            # Pydantic v2 validation schemas
│   │   ├── auth.py               # PBKDF2 hashing & JWT authorization
│   │   ├── seed_data.py          # Interconnected synthetic ecosystem seeder
│   │   ├── helpers.py            # Model serialization utilities
│   │   ├── services/             # Core business & heuristic services
│   │   │   ├── matching_engine.py    # Opportunity Graph AI scoring engine
│   │   │   ├── startup_validator.py  # 14-section lean startup hypothesis engine
│   │   │   └── llm_provider.py       # Optional LLM provider abstraction
│   │   └── routers/              # Clean modular REST API routers
│   │       ├── auth.py
│   │       ├── opportunities.py
│   │       ├── matching.py
│   │       ├── teammates.py
│   │       ├── roadmaps.py
│   │       ├── startup_lab.py
│   │       ├── portfolio.py
│   │       ├── recruiter.py
│   │       ├── college.py
│   │       ├── admin.py
│   │       ├── notifications.py
│   │       ├── subscriptions.py
│   │       ├── alumni.py
│   │       ├── requests.py
│   │       ├── messages.py
│   │       └── users.py
│   ├── tests/                    # Automated Pytest suite (31 tests)
│   │   ├── conftest.py
│   │   ├── test_mentormesh_scenarios.py  # Scenarios A through G
│   │   ├── test_auth.py
│   │   ├── test_alumni.py
│   │   ├── test_recommender.py
│   │   ├── test_requests.py
│   │   └── test_messages.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   │   ├── Navbar.jsx        # Sticky navigation with role switcher & unread bell
│   │   │   ├── Footer.jsx        # Comprehensive footer with quick navigation
│   │   │   ├── DemoRoleSwitcher.jsx # 1-Click fast role switcher bar
│   │   │   ├── OpportunityGraphVisualizer.jsx # Interactive SVG/Canvas graph
│   │   │   ├── OpportunityCard.jsx
│   │   │   ├── ScoreMeter.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Global session state & role indicators
│   │   ├── pages/                # 34 Complete application screens
│   │   │   ├── LandingPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── OpportunitiesPage.jsx
│   │   │   ├── OpportunityGraphPage.jsx
│   │   │   ├── SkillGapPage.jsx
│   │   │   ├── LearningRoadmapPage.jsx
│   │   │   ├── TeammateFinderPage.jsx
│   │   │   ├── StartupLabPage.jsx
│   │   │   ├── PortfolioPage.jsx
│   │   │   ├── ApplicationsPage.jsx
│   │   │   ├── RecruiterDashboardPage.jsx
│   │   │   ├── CollegeDashboardPage.jsx
│   │   │   ├── AdminDashboardPage.jsx
│   │   │   ├── NotificationsPage.jsx
│   │   │   ├── AlumniDirectoryPage.jsx
│   │   │   ├── MessageGeneratorPage.jsx
│   │   │   ├── MentorshipRequestPage.jsx
│   │   │   ├── PricingPage.jsx
│   │   │   └── ... (Public marketing & informational pages)
│   │   ├── services/
│   │   │   └── api.js            # Centralized API service client
│   │   ├── styles/
│   │   │   ├── theme.css         # Design tokens & color system
│   │   │   └── index.css         # Responsive styling
│   │   ├── test/                 # Automated Vitest suite (17 tests)
│   │   ├── App.jsx               # React Router v7 routes
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── docs/                         # Complete Project Documentation
│   ├── PRODUCT_REQUIREMENTS.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_GUIDE.md
│   ├── BUSINESS_MODEL.md
│   ├── DEMO_SCRIPT.md
│   ├── TEST_REPORT.md
│   └── ROADMAP.md
├── .gitignore
└── README.md
```

- **Frontend:** React 19, Vite 8, React Router 7, Lucide Icons, Recharts, Custom Theme Tokens.
- **Backend:** Python, FastAPI, SQLAlchemy 2.0, Pydantic v2, PyJWT.
- **Database:** SQLite (local zero-config development) / PostgreSQL (production compatible).
- **Testing:** Pytest (35 backend tests) + Vitest (22 frontend tests) = **57 automated tests passing**.

---

## ⚡ Quick Start Guide (Windows PowerShell)

### Prerequisites
- **Python 3.10+** (Tested on Python 3.14)
- **Node.js 18+** (Tested on Node.js v24)
- **npm 9+**

---

### Step 1: Backend Setup & Run

Open a Windows PowerShell terminal in the project directory:

```powershell
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server (runs on port 8000)
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

> **Automatic DB & Seed Data:** On startup, FastAPI automatically creates `mentormesh.db` and populates the database with synthetic demo students, mentors, founders, recruiters, and opportunities.
> 
> **Interactive Swagger API Documentation:** Available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

### Step 2: Frontend Setup & Run

Open a **second** Windows PowerShell terminal in the project directory:

```powershell
# Navigate to frontend directory
cd frontend

# Install dependencies (if not already installed)
npm install

# Start the Vite development server (runs on port 5173)
npm run dev -- --host 127.0.0.1 --port 5173
```

Now open your web browser and visit:  
👉 **`http://127.0.0.1:5173`**

---

## 🔑 Fictional Demo Accounts (For Instant Evaluation)

All seed accounts use the default password: **`demo123`**

You can also use the **1-Click Demo Role Switcher bar** at the top of the webpage to change personas instantly!

| Role | Name | Email | Bio / Headline |
| :--- | :--- | :--- | :--- |
| **Student** | Alex Rivera | `student@mentormesh.edu` | Senior CS Undergrad aiming for distributed systems |
| **Student** | Maya Chen | `maya.student@mentormesh.edu` | Junior studying Data Science & Applied ML |
| **Startup Founder**| Sarah Lin | `founder@mentormesh.edu` | Founder at HealthFlow AI (Seeking Frontend Co-Founder) |
| **Recruiter** | Rachel Adams | `recruiter@mentormesh.edu` | Tech Talent Lead at TechCorp AI |
| **Alumni / Mentor**| Marcus Vance | `alumni@mentormesh.edu` | Staff Software Engineer at CloudScale Systems |
| **Alumni / Mentor**| Elena Rostova | `elena.ai@mentormesh.edu` | Senior ML Scientist at Vertex AI |
| **College Admin** | Dean Vikram Sharma | `college@mentormesh.edu` | Dean of Engineering & Placements at Texas Tech |
| **Administrator** | System Admin | `admin@mentormesh.edu` | Platform Administrator & Content Moderator |

*(Note: Original test-suite credentials such as `student@mentormesh.edu` and `alumni@mentormesh.edu` are also preserved for backward compatibility).*

---

## 🧪 Running Automated Tests

### Run Backend Tests (Pytest)
```powershell
cd backend
python -m pytest
```
*Result: 31 passed in 5.00s (including end-to-end Scenarios A through G).*

### Run Frontend Tests (Vitest)
```powershell
cd frontend
npm test
```
*Result: 17 passed across 6 test suites.*

### Run Production Build Check
```powershell
cd frontend
npm run build
```
*Result: 0 errors; production bundle compiled in `dist/`.*

---

## 📚 Detailed Documentation

All detailed project specifications, architectural guides, and strategy documents are located in the [`docs/`](docs/) directory:

- [**docs/PRODUCT_REQUIREMENTS.md**](docs/PRODUCT_REQUIREMENTS.md) — Comprehensive PRD with user personas, user journeys, and feature specifications.
- [**docs/ARCHITECTURE.md**](docs/ARCHITECTURE.md) — High-level system architecture, service layer breakdown, and deployment topology.
- [**docs/DATABASE_SCHEMA.md**](docs/DATABASE_SCHEMA.md) — Relational schema reference with all 15 tables, fields, constraints, and foreign keys.
- [**docs/API_GUIDE.md**](docs/API_GUIDE.md) — REST API reference with endpoints, sample payloads, and responses.
- [**docs/BUSINESS_MODEL.md**](docs/BUSINESS_MODEL.md) — Monetization strategy, tiered subscription pricing, unit economics, and validation hypotheses.
- [**docs/DEMO_SCRIPT.md**](docs/DEMO_SCRIPT.md) — Step-by-step evaluator presentation script covering all 6 personas.
- [**docs/TEST_REPORT.md**](docs/TEST_REPORT.md) — Test execution report detailing all 48 test assertions and verification results.
- [**docs/ROADMAP.md**](docs/ROADMAP.md) — Near-term commercialization and long-term enterprise institutional roadmap.

---

## 🔒 Security & Data Integrity Disclaimers

1. **Synthetic Demo Data:** All student profiles, mentor biographies, startup ideas, and opportunity postings in development are synthetic records designed to test the Opportunity Graph matching heuristics. None represent verified live employment or actual companies.
2. **Deterministic Heuristic Scores:** Match percentages (0–100%) and skill-gap recommendations are explainable algorithmic heuristics based on self-reported and listing requirements; they do not guarantee selection or employment.
3. **Credentials & Secrets:** Development uses placeholder secrets in `.env.example`. In production, supply cryptographically strong random strings for `JWT_SECRET` and genuine database credentials.

## Changes Made — Paid Mentorship Marketplace

 Paid Mentorship Marketplace
- Added a mentorship marketplace where mentors can publish paid mentorship offerings.
- Students can browse available offerings and create bookings.
- Mentors can deactivate their offerings.

 Platform Commission and Revenue Model
- Added a configurable platform commission system.
- Default platform commission is **20%**.
- Mentor share is **80%** of the session price, before any applicable adjustments.
- Commission is configured using `MENTORMESH_COMMISSION_BPS=2000`.
- Financial amounts are stored in integer paise.

**Example:** For a ₹1,000 mentorship session, the platform commission is ₹200 and the mentor share is ₹800.

 Booking and Demo Payment Flow
- Added booking creation and booking completion endpoints.
- Added a demo payment endpoint for development and testing.
- Booking records track payment status, booking status, commission, mentor share, and payout status.

**Note:** The current payment flow is for demonstration only. It does not process real payments or transfer money to mentors.

 Mentor Earnings and Admin Revenue
- Added an endpoint to view mentor earnings.
- Added an admin revenue endpoint with administrator access restrictions.
- Added financial ledger records for tracking platform commission and mentor share.

 Backend Changes
- Added `MentorOffering` and `PaidBooking` database models.
- Added the marketplace API router in `backend/app/routers/marketplace.py`.
- Registered the marketplace router in `backend/app/main.py`.
- Added marketplace backend tests in `backend/tests/test_marketplace.py`.

 Frontend Changes
- Added `frontend/src/pages/MentorMarketplacePage.jsx`.
- Added marketplace API methods in `frontend/src/services/api.js`.
- Added the protected `/mentorship-marketplace` route in `frontend/src/App.jsx`.
- Updated `frontend/src/pages/PricingPage.jsx` with business-model information.

 Configuration Changes
Added the following environment variables to `backend/.env.example`:

- `MENTORMESH_COMMISSION_BPS=2000` — sets the default platform commission to 20%.
- `MENTORMESH_ALLOW_DEMO_PAYMENTS=true` — configures the demo payment feature.

 Testing and Production Readiness
- Added a dedicated marketplace test file.
- Run the marketplace tests before documenting them as passing.
- A production launch still requires real payment gateway integration, verified payment webhooks, refunds and dispute handling, secure mentor payouts, and appropriate database migrations.



## AI Platform Upgrade

The backend now includes a transparent career-knowledge retrieval layer, optional OpenAI/Gemini generation, a small retrieval evaluation suite, and Docker Compose deployment files. The retrieval layer currently uses TF-IDF/cosine similarity over a curated local knowledge base; it does **not** claim to use neural embeddings or a hosted vector database. External generation is optional and requires the relevant provider key. Without a key, the existing deterministic advisor remains available.

### Configure optional AI generation

Copy `backend/.env.example` to `backend/.env`. Set `AI_PROVIDER=auto` to select OpenAI or Gemini from the available API key, or explicitly select `openai`, `gemini`, or `deterministic`. Never commit `backend/.env`.

### Run with Docker Compose

```bash
cp backend/.env.example backend/.env
# Edit backend/.env and set a strong JWT_SECRET before exposing the service.
docker compose up --build
```

Open `http://localhost:8080`; the API is proxied through `/api/` and The backend API and Swagger UI are available at `http://localhost:8000` and `http://localhost:8000/docs`; the backend container publishes port 8000 for API inspection. The frontend container proxies application `/api/` calls to the backend.

### Evaluate retrieval

```bash
cd backend
python -m pytest tests/test_rag_retriever.py tests/test_ai_evaluation.py tests/test_llm_provider.py
```
