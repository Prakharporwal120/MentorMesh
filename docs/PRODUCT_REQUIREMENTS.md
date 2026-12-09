# MentorMesh AI — Product Requirements Document (PRD)

**Product Name:** MentorMesh AI  
**Tagline:** *Discover Your Potential. Connect with Opportunity.*  
**Category:** AI-Powered Talent Discovery, Career Development, Startup Collaboration & Opportunity Intelligence Platform  
**Target Market:** College Students, Early-Career Job Seekers, Early-Stage Startups, Mentors/Alumni, Recruiters, and College Placement Cells  
**Version:** 2.0.0-MVP  
**Status:** Implemented & Verified

---

## 1. Executive Summary & Vision

MentorMesh AI addresses the severe market fragmentation in career discovery, startup recruiting, and collegiate career services. Traditional job boards operate as opaque keyword search engines where applicants send resumes into black holes without actionable feedback, while college placement cells struggle to monitor actual student skill readiness. 

MentorMesh AI transforms this dynamic with the **Opportunity Graph AI™**: an explainable relationship intelligence engine connecting:
$$\text{People} \longleftrightarrow \text{Skills} \longleftrightarrow \text{Interests} \longleftrightarrow \text{Projects} \longleftrightarrow \text{Opportunities} \longleftrightarrow \text{Mentors} \longleftrightarrow \text{Teams} \longleftrightarrow \text{Startups}$$

Instead of black-box matching, MentorMesh AI delivers transparent, 0–100% explainable match scoring with skill overlap breakdowns, missing competency identification, customized learning roadmaps, and instant peer/mentor collaboration pathways.

---

## 2. Core Personas & Roles

MentorMesh AI natively supports six interconnected user roles with strict Role-Based Access Control (RBAC):

| Role | Primary Persona | Key Pain Points | Core Platform Value Proposition |
| :--- | :--- | :--- | :--- |
| **Student** | Alex Rivera (CS Senior) | Unsure which roles match skills; unaware of missing competencies; cold outreach fails. | Explainable matching, skill-gap roadmapping, proof-of-skill portfolio, warm alumni introductions. |
| **Job Seeker / Professional** | Elena Gomez (Junior Dev) | Needs career pivot guidance; wants to showcase real project proof beyond resumes. | Direct opportunity applications, portfolio verification, personalized mentorship requests. |
| **Startup Founder** | Sarah Lin (HealthTech Founder) | Can't afford agency recruiting; needs co-founders and engineers who match specific technical stacks. | Co-founder & teammate finder, Idea-to-Startup Validation Lab, applicant skill matching. |
| **Mentor / Alumni** | Marcus Vance (Staff Engineer) | Overwhelmed by generic spam; wants structured, high-impact mentoring. | Tailored inbound student requests with clear topics (mock interview, resume, system design), 1-click status management. |
| **Recruiter / Hiring Team** | Rachel Adams (Tech Talent Lead) | Screening hundreds of unqualified resumes; low signal-to-noise ratio. | Candidate skill scoring, applicant pipeline tracker (Shortlist/Interview/Offer), verified portfolio links. |
| **College Placement Admin** | Dean Vikram Sharma | Blind to actual student skill readiness; relying on stale annual survey data. | Real-time aggregate readiness dashboard, cohort skill distribution, institutional reporting. |

---

## 3. Functional Requirements & Feature Specifications

### 3.1 Opportunity Graph AI & Explainable Matching
- **Deterministic Heuristic Engine:** Multi-factor scoring algorithm combining:
  - Skill Overlap (40%)
  - Career Goal Alignment (20%)
  - Project Experience & Evidence (15%)
  - Industry Interest (10%)
  - Work Mode / Location Preference (10%)
  - Availability & Commitment Alignment (5%)
- **Score Normalization:** Normalized to a transparent scale of 0 to 100%.
- **Explainability Contract:** Every recommendation returns:
  - `match_score` (integer 0–100)
  - `matched_skills` (list of overlapping skills)
  - `missing_skills` (skills required by the opportunity but not currently reported by the user)
  - `breakdown` (category weights and points achieved)
  - `reasons` (bulleted human-readable rationale)
- **Interactive Relationship Graph:** Visual SVG/Canvas canvas displaying nodes (User, Skill, Opportunity, Mentor, Team) with interactive filtering, connection toggles, and direct detail drawers.

### 3.2 Opportunity Discovery & Application Tracking
- **Multi-Type Listings:** Full-time, Internship, Part-time, Freelance, Startup Collaboration, Hackathons, Research, and Volunteering.
- **Search & Filters:** Real-time search across title, organization, description, skills, location, and work mode (Remote / Hybrid / Onsite).
- **Save & Apply:** One-click saving to `Saved Opportunities`; structured application submission with profile snapshot and cover note.
- **Application Lifecycle:** Strict state transitions (`submitted` $\rightarrow$ `under_review` $\rightarrow$ `shortlisted` $\rightarrow$ `interview_scheduled` $\rightarrow$ `offered` $\rightarrow$ `rejected` $\rightarrow$ `withdrawn`).

### 3.3 Alumni & Mentorship Module (MentorMesh Core)
- **Alumni Directory:** Filterable by department, industry, graduation year, and mentorship availability.
- **AI-Powered Outreach Generator:** Generates professional networking cold messages in 4 distinct tones (Professional, Enthusiastic, Casual & Warm, Concise).
- **Structured Request Workflow:** Students request mentorship with defined topics (Career Transition, Resume Review, Mock Interview); mentors accept (with meeting links/notes) or decline with feedback.

### 3.4 Teammate & Co-Founder Finder
- **Collaboration Projects:** Founders and student leads post project initiatives with problem statements, stage (Idea, MVP, Growth), roles needed, and expected weekly commitment.
- **Complementary Matching:** Matches candidates possessing missing skills needed by the project.
- **Join Requests:** Inbound application workflow for collaborators to join projects.

### 3.5 Skill-Gap Analyzer & Learning Roadmaps
- **Target Role Benchmarking:** Analyzes target job role requirements against user skills.
- **Automated Roadmap Generation:** Creates structured, sequenced learning milestones with priority levels (High/Medium/Low), estimated study hours, practical portfolio project suggestions, and curated learning objectives.
- **Progress Tracking:** Toggleable completion checkboxes with real-time percentage completion metrics.

### 3.6 Idea-to-Startup Validation Lab
- **Structured Idea Ingestion:** Founder inputs title, target audience, problem, proposed solution, geography, industry, stage, and budget.
- **14-Section Hypothesis Synthesis:**
  1. Problem Statement Clarity & Validation
  2. Target Customer Profile (ICP & Buyer Personas)
  3. Problem-Solution Fit Hypotheses
  4. Existing Alternatives & Market Hypotheses
  5. Differentiation & Moat Hypotheses
  6. Suggested Customer Discovery Questions
  7. MVP Feature Prioritization Matrix (Must / Nice / Omit)
  8. Initial Business Model & Pricing Structure
  9. Revenue & Unit Economic Hypotheses
  10. Critical Risks & Key Assumptions
  11. 30-Day Lean Validation Experiment Plan
  12. Core Validation Metrics (North Star & Guardrails)
  13. Suggested Team Roles & Competencies
  14. 30-Day Execution Roadmap (Week-by-Week Action Items)

### 3.7 Proof-of-Skill Portfolio
- **Project Showcase:** Title, description, demonstrated skills, GitHub repo link, live demo link, and role contribution.
- **Verification Integrity:** Clearly distinguishes self-reported projects from verified portfolio submissions.

### 3.8 Role Dashboards & Institutional Intelligence
- **Recruiter Dashboard:** Opportunity creator hub, pipeline kanban, applicant skill matching, status updates.
- **College Dashboard:** Aggregate student skill distribution, readiness scores, top in-demand skills, exportable institutional data.
- **Admin Dashboard:** Platform moderation, user management, audit logs, system statistics.

---

## 4. Non-Functional Requirements

- **Security:** PBKDF2 password hashing (100k iterations), signed JWT tokens, server-side RBAC enforcement on all mutations.
- **Reliability:** Idempotent database migrations and seeding; zero crashes on missing third-party keys.
- **Portability:** SQLite out-of-the-box for local single-command evaluation; PostgreSQL-ready SQLAlchemy models for enterprise cloud deployment.
- **Performance:** Sub-100ms API response times for matching calculations; optimized frontend bundle with tree-shaken Lucide icons and Recharts data visualizations.
