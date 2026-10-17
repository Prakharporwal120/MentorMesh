# 🌐 MentorMesh AI

<div align="center">

![MentorMesh Banner](https://img.shields.io/badge/MentorMesh-AI%20Ecosystem-2563eb?style=for-the-badge&logo=rocket&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React 19](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite 8](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Python 3.14](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Pytest & Vitest](https://img.shields.io/badge/Tests-57%20Passing-16a34a?style=for-the-badge&logo=checkmarx&logoColor=white)

**Discover Your Potential. Connect with Opportunity.**  
*An AI-Powered Talent Discovery, Career Advisory, Startup Co-Founder Matchmaking & Opportunity Intelligence Ecosystem.*

[Live Demo](#-quick-start-guide) • [Core Features](#-core-features--modules) • [Architecture](#-architecture--tech-stack) • [Demo Credentials](#-pre-seeded-demo-accounts) • [API Guide](#-api-endpoints-reference)

---

</div>

## 📖 Table of Contents
- [Project Overview](#-project-overview)
- [Why MentorMesh? (Problem vs Solution)](#-why-mentormesh-problem-vs-solution)
- [Core Features & Modules](#-core-features--modules)
  - [1. AI Career Chat](#1-ai-career-chat-profile-grounded-advisory)
  - [2. Team Skill Map & Multidisciplinary Matrix](#2-team-skill-map--talent-gap-matcher)
  - [3. Trust & Safety Layer & Scam Mitigation](#3-trust--safety-layer--scam-mitigation)
  - [4. Opportunity Graph AI™ (Explainable Matching)](#4-opportunity-graph-ai--explainable-matching)
  - [5. Alumni & Mentorship Network](#5-alumni--mentorship-network)
  - [6. Startup Validation Lab](#6-startup-validation-lab)
  - [7. Skill-Gap Analyzer & Roadmap Generator](#7-skill-gap-analyzer--learning-roadmaps)
  - [8. Hiring & Placement Portals](#8-recruiter-hub--college-placement-portal)
- [Architecture & Tech Stack](#-architecture--tech-stack)
- [Repository Structure](#-repository-structure)
- [Quick Start Guide (Run Locally)](#-quick-start-guide)
- [Pre-Seeded Demo Accounts](#-pre-seeded-demo-accounts)
- [API Endpoints Reference](#-api-endpoints-reference)
- [Automated Testing & Verification](#-automated-testing--verification)
- [Security & Moderation](#-security--moderation)
- [License & Contributing](#-license)

---

## 🚀 Project Overview

**MentorMesh AI** transforms traditional, fragmented job boards and disjointed college placement systems into a unified, relationship-driven opportunity network. 

Instead of opaque keyword filters, MentorMesh uses **explainable multi-signal heuristics** and **profile-grounded AI** to bridge the gap between:
- 🎓 **Students & Job Seekers** looking for transparent career roadmaps, portfolio reviews, and internships.
- 🚀 **Startup Founders** looking for complementary co-founders and gap-filling technical teammates.
- 🤝 **Alumni & Mentors** eager to offer 1-on-1 guidance, mock interviews, and referrals.
- 🏢 **Recruiters** seeking skill-verified, project-tested talent.
- 🏛️ **College Placement Cells** tracking institutional cohort competencies and placement metrics.

---

## 💡 Why MentorMesh? (Problem vs Solution)

| Traditional Job Boards & Networks | MentorMesh AI Solution |
|---|---|
| **Black-box ATS filters:** Candidates never know why they were rejected. | **Explainable Match Scores:** Detailed % breakdown highlighting matched skills, missing skills, and exact reasons. |
| **Generic Chatbots:** Give boilerplate advice disconnected from user skills. | **AI Career Chat:** Evaluates verified skills, career goals, and portfolio projects to give customized 30-day plans. |
| **Random Co-Founder Search:** Blind messaging on LinkedIn with no skill balance. | **Team Skill Map:** Evaluates 6 core startup disciplines (Frontend, Backend, AI, DevOps, Product, Business) and pinpoints missing talent. |
| **Prevalent Scams:** Fraudulent job postings demanding upfront training fees or deposits. | **Trust & Safety Layer:** Automated scam keyword scanner, community reporting dialog, partner badges, and admin moderation queue. |
| **Cold InMail Ignored:** Students struggle to write outreach messages to mentors. | **AI Message Generator:** Creates high-converting introductory messages across 4 tailored tones. |

---

## 🌟 Core Features & Modules

### 1. AI Career Chat (Profile-Grounded Advisory)
- **Context-Aware Dialogue:** Converses interactively with candidates using context directly retrieved from their verified skills, career goals, GitHub projects, and application history.
- **Real-World Strategic Advice:** Provides tailored 30-day roadmaps, technical interview preparation questions, resume reviews, and startup transition strategies.
- **Session Persistence:** Retains chat history across page refreshes with one-click history clearing.
- **Local Fallback Mode:** Operates smoothly with deterministic heuristics when cloud LLM API keys are not configured.

### 2. Team Skill Map & Talent Gap Matcher
- **Multidisciplinary 6-Domain Matrix:** Analyzes collective startup team coverage across:
  1. `Frontend` (React, UI/UX, Web Design)
  2. `Backend` (FastAPI, Node.js, Python, Databases)
  3. `AI/ML` (PyTorch, TensorFlow, NLP, LLMs)
  4. `DevOps` (Docker, Kubernetes, AWS, CI/CD)
  5. `Product/UX` (Product Discovery, Wireframing, Figma)
  6. `Business` (Growth, Sales, Finance, Go-To-Market)
- **Overall Readiness Gauge:** Computes a launch-velocity percentage score measuring MVP execution feasibility.
- **Critical Gap Alerts:** Flags missing or weak disciplines (e.g., *"Critical Gap: No DevOps or Cloud Engineer"*).
- **Automated Candidate Discovery:** Recommends verified talent whose expertise directly plugs the startup team's missing skill domains with one-click recruitment.

### 3. Trust & Safety Layer & Scam Mitigation
- **Automated Scam Pattern Scanner:** Real-time text scanner flagging upfront fee demands, training charges, deposits, or fraudulent recruiters (`POST /api/trust-safety/scan-content`).
- **Community Incident Reports:** One-click report modal accessible on all opportunities, mentors, and user cards with instant heuristic verification.
- **Trust Scores & Verification Badges:** Dynamic trust scoring (0–100%) and multi-tier badges:
  - 🥇 **Gold Verified Partner:** High-trust founder or vetted corporate partner.
  - 🥈 **Verified Member:** Verified student, mentor, or recruiter identity.
  - ⚠️ **Under Moderation Review:** Flagged account under admin review.
- **Admin Moderation Command Center:** Centralized queue to inspect pending scam reports, review evidence, dismiss false alarms, or confirm bans.

### 4. Opportunity Graph AI™ & Explainable Matching
- **Multi-Signal Heuristic Match Engine:** Weighted formula computing:
  - *Required Skill Overlap (40%)*
  - *Career Goal Alignment (20%)*
  - *Portfolio Project Experience (15%)*
  - *Industry Interest Alignment (10%)*
  - *Work Mode Preference (10%)*
  - *Availability Factor (5%)*
- **Visual Relationship Web:** Interactive SVG/Canvas graph linking Candidates, Opportunities, Skills, Mentors, and Co-Founders.
- **Transparent Score Breakdown:** Displays matched skills, missing skills, and human-readable explanation sentences.

### 5. Alumni & Mentorship Network
- **Directory of Verified Mentors:** Filter by industry, domain expertise, graduation class, and mentorship availability.
- **AI Cold Outreach Generator:** Generates personalized cold messages in 4 distinct tones: *Professional*, *Enthusiastic*, *Casual & Warm*, or *Concise*.
- **Structured Mentorship Booking:** Formal requests categorized by inquiry type (*System Design*, *Mock Interview*, *Resume Review*) with acceptance notes and video meeting links.

### 6. Startup Validation Lab
- **Structured Idea Workspace:** Ingests problem statements, proposed solutions, target geography, industry, and budget constraints.
- **14-Section Lean Strategy Report:** Synthesizes ICP personas, problem-solution fit hypotheses, competitor alternatives, customer discovery interview questions, MVP feature prioritization (Must/Nice/Omit), and a 30-day execution roadmap.

### 7. Skill-Gap Analyzer & Learning Roadmaps
- **Target Role Benchmarking:** Compares candidate's skills against current market job requirements.
- **Automated Milestone Roadmaps:** Generates prioritized learning milestones with estimated study hours, practical portfolio projects, and curated learning objectives.
- **Interactive Checklists:** Checkboxes update overall completion progress in real time.

### 8. Recruiter Hub & College Placement Portal
- **Recruiter Pipeline Kanban:** Manage candidates through `Submitted` ➔ `Under Review` ➔ `Shortlisted` ➔ `Interview Scheduled` ➔ `Offered` ➔ `Hired`.
- **College Placement Analytics:** Real-time visibility into student cohort readiness index, top in-demand skills, and departmental placement rates with strict tenant data isolation.

---

## 🏗️ Architecture & Tech Stack

```
                          ┌─────────────────────────────────────┐
                          │         MentorMesh AI UI            │
                          │   (React 19 + Vite 8 + Recharts)    │
                          └──────────────────┬──────────────────┘
                                             │  HTTP / REST (JSON)
                                             ▼
                          ┌─────────────────────────────────────┐
                          │         FastAPI Backend             │
                          │  (Python 3.14 + Pydantic v2 + JWT)  │
                          └──────┬───────────┬───────────┬──────┘
                                 │           │           │
            ┌────────────────────┘           │           └────────────────────┐
            ▼                                ▼                                ▼
  ┌──────────────────┐             ┌──────────────────┐             ┌──────────────────┐
  │  Core Engines    │             │  Trust & Safety  │             │ Relational Store │
  │ • Graph AI™      │             │ • Scam Scanner   │             │ • SQLite / PG    │
  │ • Career Advisor │             │ • Incident Queue │             │ • SQLAlchemy 2.0 │
  │ • Team Skill Map │             │ • Partner Badges │             │ • 18 Data Tables │
  └──────────────────┘             └──────────────────┘             └──────────────────┘
```

- **Frontend:** React 19, Vite 8, React Router v7, Lucide Icons, Recharts, Custom Responsive CSS.
- **Backend:** Python 3.10+ (tested on Python 3.14), FastAPI, SQLAlchemy 2.0, Pydantic v2, PyJWT.
- **Database:** SQLite (zero-config local dev with pre-seeded demo data) / PostgreSQL compatible.
- **Security:** PBKDF2 password hashing (100,000 rounds with individual cryptographic salt), role-based access control (RBAC), bearer JWT tokens.

---

## 📂 Repository Structure

```
MentorMesh-main/
├── README.md                          # Master Project Documentation (This File)
└── MentorMesh/
    ├── backend/                       # FastAPI Backend
    │   ├── app/
    │   │   ├── main.py                # Application entrypoint & lifespan seeder
    │   │   ├── config.py              # Environment configuration & JWT settings
    │   │   ├── database.py            # SQLAlchemy database engine
    │   │   ├── models.py              # 18 Relational database models
    │   │   ├── schemas.py             # Pydantic request & response schemas
    │   │   ├── auth.py                # PBKDF2 hashing & JWT authorization
    │   │   ├── seed_data.py           # Synthetic ecosystem seeder
    │   │   ├── services/
    │   │   │   ├── matching_engine.py      # Opportunity Graph AI scoring engine
    │   │   │   ├── career_advisor.py       # Profile-grounded AI career chat engine
    │   │   │   ├── team_skill_mapper.py    # 6-Domain matrix & candidate matcher
    │   │   │   ├── trust_safety_service.py # Scam keyword scanner & trust scorer
    │   │   │   ├── startup_validator.py    # 14-section lean startup engine
    │   │   │   └── llm_provider.py         # Local / Cloud LLM provider
    │   │   └── routers/               # Modular REST endpoints
    │   │       ├── auth.py
    │   │       ├── career_chat.py     # AI Career Chat routes
    │   │       ├── team_skills.py     # Team Skill Map routes
    │   │       ├── trust_safety.py    # Trust & Safety routes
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
    │   │       └── alumni.py
    │   ├── tests/                     # 35 Pytest automated tests
    │   └── requirements.txt
    │
    ├── frontend/                      # React 19 Frontend
    │   ├── src/
    │   │   ├── components/            # UI components (TrustBadge, ReportModal, etc.)
    │   │   ├── pages/                 # 36 Full application pages
    │   │   │   ├── CareerChatPage.jsx # AI Career Chat page
    │   │   │   ├── TeamSkillMapPage.jsx# Team Skill Map page
    │   │   │   ├── AdminDashboardPage.jsx# Trust moderation queue & scanner
    │   │   │   └── ...
    │   │   ├── context/AuthContext.jsx# Authentication session state
    │   │   ├── services/api.js        # Centralized REST API client
    │   │   ├── test/                  # 22 Vitest automated tests
    │   │   └── App.jsx                # React Router v7 routes
    │   ├── package.json
    │   └── vite.config.js
    │
    └── docs/                          # Detailed Technical Architecture Docs
        ├── PRODUCT_REQUIREMENTS.md
        ├── ARCHITECTURE.md
        ├── DATABASE_SCHEMA.md
        ├── API_GUIDE.md
        ├── BUSINESS_MODEL.md
        └── TEST_REPORT.md
```

---

## ⚡ Quick Start Guide

### Prerequisites
- **Python 3.10+** (Tested on Python 3.14)
- **Node.js 18+** (Tested on Node.js v24)
- **npm 9+**

---

### Step 1: Start the Backend (Terminal 1)

Open a terminal in the root folder (`MentorMesh-main`):

```powershell
# 1. Navigate to backend directory
cd MentorMesh\backend

# 2. Install dependencies
pip install -r requirements.txt

# 3. Start the FastAPI server
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

- **Backend API URL:** [http://127.0.0.1:8000](http://127.0.0.1:8000)
- **Interactive Swagger Docs:** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- *Note:* Database (`mentormesh.db`) is initialized and seeded with demo data automatically on first launch!

---

### Step 2: Start the Frontend (Terminal 2)

Open a **second** terminal in the root folder (`MentorMesh-main`):

```powershell
# 1. Navigate to frontend directory
cd MentorMesh\frontend

# 2. Install packages (if not already installed)
npm install

# 3. Start the Vite dev server
npm run dev -- --host 127.0.0.1 --port 5173
```

- **Web Application URL:** Open 👉 [http://127.0.0.1:5173](http://127.0.0.1:5173) in your browser!

---

## 🔑 Pre-Seeded Demo Accounts

All seed accounts use the default password: **`demo123`**  
You can also use the **Quick Demo Switcher bar** at the top of the frontend to switch personas instantly with one click!

| Persona | Email | Password | Recommended Testing Flow |
|---|---|---|---|
| 🎓 **Student** | `aarav.sharma@example.com` | `demo123` | **AI Career Chat**, Skill-Gap Roadmap, Opportunity Graph, Applying for Roles |
| 🚀 **Startup Founder** | `priya.patel@example.com` | `demo123` | **Team Skill Map**, Candidate Matcher, Startup Lab, Co-Founder Recruiting |
| 🤝 **Alumni / Mentor** | `dr.marcus.vance@example.com` | `demo123` | Mentorship Requests, Cold Outreach Generator, Verified Partner Profile |
| 🏢 **Corporate Recruiter** | `sophia.chen@example.com` | `demo123` | Hiring Hub, Candidate Pipeline Kanban, Create New Opportunities |
| 🏛️ **College Admin** | `dean.sharma@example.com` | `demo123` | Institutional Analytics, Student Cohort Readiness, Placement Metrics |
| 🛡️ **Platform Admin** | `admin@mentormesh.ai` | `demo123` | **Trust & Safety Moderation Queue**, Scam Scanner Sandbox, User Roles |

---

## 📡 API Endpoints Reference

### 🤖 AI Career Chat
- `POST /api/career-chat/message` — Submit consultation prompt & receive profile-grounded advice.
- `GET /api/career-chat/history?session_id=default` — Retrieve conversation history.
- `DELETE /api/career-chat/clear?session_id=default` — Clear active chat session.

### 🧩 Team Skill Map
- `GET /api/team-skills/projects` — List collaboration projects owned by or including user.
- `GET /api/team-skills/{project_id}` — Get 6-domain coverage matrix, readiness score & critical gaps.
- `POST /api/team-skills/{project_id}/members` — Add member to startup project team.
- `DELETE /api/team-skills/{project_id}/members/{user_id}` — Remove member from team.
- `GET /api/team-skills/{project_id}/candidates` — Get gap-filling candidate recommendations.

### 🛡️ Trust & Safety Layer
- `POST /api/trust-safety/report` — Submit incident report (scam, fee demand, harassment, etc.).
- `GET /api/trust-safety/reports?status_filter=pending` — Admin incident moderation queue.
- `PATCH /api/trust-safety/reports/{report_id}` — Resolve or dismiss report & flag target.
- `POST /api/trust-safety/scan-content` — Real-time automated scam/fee pattern analyzer.
- `GET /api/trust-safety/user/{user_id}/badge` — Retrieve user trust score and partner badge.

### 💼 Opportunities & Matching
- `GET /api/opportunities` — Browse and filter jobs/internships.
- `POST /api/opportunities/{id}/apply` — Apply with profile snapshot.
- `GET /api/matching/opportunities` — Explainable multi-signal opportunity recommendations.
- `GET /api/matching/graph` — Full graph dataset (nodes & links) for Graph AI™ visualizer.

### 🤝 Mentorship & Alumni
- `GET /api/alumni` — Filterable directory of verified mentors.
- `POST /api/requests` — Submit structured mentorship session request.
- `POST /api/messages/generate` — Generate AI introductory cold outreach messages.

---

## 🧪 Automated Testing & Verification

MentorMesh features a comprehensive test suite across backend and frontend:

```text
Backend Tests (Pytest):   35 Passed (100%)
Frontend Tests (Vitest):  22 Passed (100%)
Total Automated Tests:    57 Passed (100%)
```

### Running Backend Tests
```powershell
cd MentorMesh\backend
python -m pytest
```

### Running Frontend Tests & Production Build
```powershell
cd MentorMesh\frontend
npm test
npm run build
```

---

## 🔒 Security & Moderation

1. **Authentication:** Stateless JSON Web Tokens (JWT) signed with HMAC-SHA256.
2. **Password Hashing:** PBKDF2 with SHA-256 using 100,000 iterations and per-user cryptographic salts.
3. **Role-Based Access Control (RBAC):** Strict server-side route guards enforcing roles (`student`, `professional`, `founder`, `mentor`, `recruiter`, `college_admin`, `admin`).
4. **Data Isolation:** Institutional and corporate tenant isolation preventing cross-organization data leakage.
5. **Zero-Tolerance Anti-Scam Heuristics:** Automated scanning rejects any postings demanding training fees, application deposits, or monetary transactions.

---

## 📄 License

This project is licensed under the **MIT License**.

<div align="center">

Built with ❤️ for students, mentors, founders, and colleges worldwide.  
**MentorMesh AI — Discover Your Potential. Connect with Opportunity.**

</div>
