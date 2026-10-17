# MentorMesh AI — Evaluator & Demo Presentation Script

**Purpose:** Comprehensive, step-by-step walkthrough script for evaluating the end-to-end MentorMesh AI MVP ecosystem.  
**Pre-requisite:** Ensure backend (`http://127.0.0.1:8000`) and frontend (`http://127.0.0.1:5173`) are running.  
**Demo Password for All Accounts:** `demo123`

---

## ⚡ Fast-Track: Instant 1-Click Role Switcher

You do not need to manually log out and log in repeatedly! At the very top of the web page, click on any avatar in the **Demo Role Switcher bar** to instantly switch sessions between:
- 🎓 **Alex Rivera (Student)**
- 🚀 **Sarah Lin (Founder)**
- 💼 **Rachel Adams (Recruiter)**
- 🌟 **Marcus Vance (Mentor/Alumni)**
- 🏛️ **Dean Sharma (College Admin)**
- 🛡️ **System Administrator**

---

## Act 1: The Student Journey (Alex Rivera)

1. **Visit the Landing Page (`/`):**
   - Note the clear hero value proposition: *"Discover Your Potential. Connect with Opportunity."*
   - Scroll through the 3-step explanation, live Opportunity Graph teaser, and audience solutions.
   - Click **"Find My Opportunities"** or login using `student@mentormesh.edu` (`demo123`).

2. **Explore Student Command Center (`/dashboard`):**
   - Review Profile Completeness (85%), verified skills badges, and real-time activity feed.
   - Observe the **Top Recommended Opportunities** displaying calculated match percentages (e.g. 88% Match).

3. **Experience Opportunity Graph AI (`/graph`):**
   - Navigate to the **Opportunity Graph** via the top navigation bar.
   - Interact with the graph: Filter by Nodes (Skills, Opportunities, Mentors, Projects).
   - Click on node **"React"** or **"Junior Full-Stack Engineer"** to view live relationship links and reason summaries.

4. **Review Explainable Opportunity Match & Apply (`/opportunities`):**
   - Click on **Opportunities** in the header.
   - Search for *"React"* or filter by *"Full-Time"*.
   - Click on an opportunity card (e.g., *Junior Full-Stack Engineer* at *TechCorp AI*).
   - Inspect the **Explainable Score Breakdown**:
     - Skill Alignment (40%)
     - Career Goal Alignment (20%)
     - Missing Skills: Clearly highlights *Docker* and *Kubernetes*.
   - Click **"Save Opportunity"** (instant bookmark badge update).
   - Click **"Apply Now"**, enter a cover note, and submit.
   - Visit **"My Applications"** (`/applications`) to confirm the application status is `submitted`.

5. **Analyze Skill-Gaps & Generate Learning Roadmap (`/skill-gap` & `/roadmap`):**
   - Navigate to **Skill-Gap Analyzer**.
   - Input target role: *"Cloud DevOps Engineer"*.
   - Review the calculated gap analysis: Matched skills vs Missing skills.
   - Click **"Generate Actionable Learning Roadmap"**.
   - Inspect the sequenced roadmap items with estimated study hours, practical portfolio projects, and curated learning objectives.
   - Click the completion checkbox on Milestone 1: observe completion percentage increase automatically.

6. **Proof-of-Skill Portfolio (`/portfolio`):**
   - Review student projects demonstrating practical abilities.
   - Click **"Add Project"**, provide a title, demonstrated skills, GitHub URL, and live demo link.

---

## Act 2: The Alumni & Mentorship Module (Marcus Vance)

1. **Student Outbound Outreach:**
   - As Alex, navigate to **Mentors (`/directory`)**.
   - Filter mentors by *Technology* or search for *Marcus Vance*.
   - Click **"Generate Intro Message"** (`/generator`).
   - Select tone: **"Professional"** or **"Enthusiastic"**. Review the tailored cold outreach letter synthesized from Alex's goals and Marcus's background.
   - Click **"Request Mentorship"** (`/request/1`), select topic *System Design Advice*, and submit.

2. **Mentor Inbound Management:**
   - Switch role to **Marcus Vance** (`alumni@mentormesh.edu`).
   - Navigate to **Mentorship Requests (`/requests`)**.
   - View Alex Rivera's pending inquiry with discussion topic and generated note.
   - Click **"Accept Request"**, input meeting instructions (e.g., *"Available Thursdays 4 PM on Google Meet: meet.google.com/xyz"*), and submit.
   - Switch back to Alex Rivera and check **Notifications (`/notifications`)** — the acceptance alert with meeting instructions appears immediately!

---

## Act 3: The Startup Founder & Team Lab (Sarah Lin)

1. **Switch to Sarah Lin (`founder@mentormesh.edu`):**
2. **Idea-to-Startup Validation Lab (`/startup-lab`):**
   - Navigate to **Startup Lab**.
   - View saved startup ideas or click **"Validate New Idea"**.
   - Review the synthesized **14-Section Lean Report**:
     - Problem Clarity
     - ICP Buyer Personas
     - Differentiation Moats
     - Suggested Customer Discovery Interview Questions
     - MVP Feature Prioritization Matrix (Must / Nice / Omit)
     - 30-Day Execution Roadmap.
3. **Find Teammates & Co-Founders (`/teammates`):**
   - Post a collaboration project: *"BioFlow Diagnostic Tablet"* seeking a *"Frontend Lead"*.
   - Review inbound join requests and accept team applicants.

---

## Act 4: The Recruiter Hiring Pipeline (Rachel Adams)

1. **Switch to Rachel Adams (`recruiter@mentormesh.edu`):**
2. **Access Recruiter Dashboard (`/recruiter`):**
   - Review active job listings created by TechCorp AI.
   - View inbound candidate pipeline.
   - Inspect applicant **Alex Rivera**: Note the **88% Match Score** and verified portfolio link.
   - Move candidate status from `submitted` to **`shortlisted`** and add interview notes.

---

## Act 5: The College Placement Cell (Dean Vikram Sharma)

1. **Switch to Dean Vikram Sharma (`college@mentormesh.edu`):**
2. **Access College Command Center (`/college`):**
   - Review institutional analytics for *Texas Tech University*:
     - Total Monitored Students: **340+**
     - Cohort Skill Readiness Index: **74.6%**
     - Top Demanded Industry Skills: Python, React, Docker, Machine Learning.
     - Student Participation in Projects and Hackathons: **62%**.
   - Confirm institutional data isolation prevents viewing unauthorized external college records.

---

## Act 6: Security & Administration Verification

1. **Attempt Unauthorized Access:**
   - Switch back to Student Alex Rivera.
   - Attempt to navigate directly to `/admin` or invoke `GET /api/admin/stats`.
   - Observe that the backend strictly returns **403 Forbidden**, proving robust server-side RBAC enforcement.
2. **Platform Admin (`admin@mentormesh.edu`):**
   - Switch to Administrator.
   - Review `/admin`: system user table, listings moderation, and platform statistics.
