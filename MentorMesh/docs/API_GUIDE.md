# MentorMesh AI — REST API Reference Guide

**Base URL:** `http://127.0.0.1:8000`  
**Interactive Swagger Docs:** `http://127.0.0.1:8000/docs`  
**OpenAPI Specification:** `http://127.0.0.1:8000/openapi.json`  
**Authentication Scheme:** Bearer Token via HTTP Header (`Authorization: Bearer <JWT>`)

---

## 1. Authentication & Identity (`/api/auth`)

### `POST /api/auth/register`
Create a new user account across any supported role.
- **Request Body:**
  ```json
  {
    "email": "student@university.edu",
    "password": "securepassword123",
    "full_name": "Jane Doe",
    "role": "student", // Options: student, job_seeker, founder, mentor, recruiter, college_admin
    "institution_name": "State Tech University",
    "skills": "React, Python, SQL"
  }
  ```
- **Response (201 Created):**
  ```json
  {
    "access_token": "eyJhbGciOi...",
    "token_type": "bearer",
    "user": { "id": 1, "email": "student@university.edu", "role": "student", ... }
  }
  ```

### `POST /api/auth/login`
Authenticate existing user and retrieve session token.
- **Request Body:** `{"email": "student@mentormesh.edu", "password": "demo123"}`
- **Response (200 OK):** `{"access_token": "...", "token_type": "bearer", "user": { ... }}`

### `GET /api/auth/me`
Retrieve currently authenticated user profile.
- **Headers:** `Authorization: Bearer <token>`
- **Response (200 OK):** User schema with verified roles, subscription tier, and skills.

---

## 2. Opportunity Intelligence & Applications (`/api/opportunities`)

### `GET /api/opportunities`
Search, filter, and paginate through public opportunity listings.
- **Query Parameters:**
  - `q` (string): Search term in title, organization, description, or skills
  - `type` (string): `full_time`, `internship`, `startup_collab`, `freelance`, `hackathon`
  - `mode` (string): `remote`, `hybrid`, `onsite`
  - `skip` (int): Pagination offset (default 0)
  - `limit` (int): Page size (default 20)
- **Response (200 OK):** List of Opportunity objects with creator details and required skills.

### `POST /api/opportunities` (Recruiter / Founder Role)
Publish a new opportunity listing.
- **Request Body:**
  ```json
  {
    "organization_name": "Vertex Robotics",
    "title": "Autonomous Systems Engineer Intern",
    "opportunity_type": "internship",
    "description": "Develop ROS2 control pipelines.",
    "required_skills": "Python, C++, ROS2, Linux",
    "work_mode": "hybrid",
    "location": "Boston, MA",
    "compensation": "$45/hr"
  }
  ```
- **Response (201 Created):** Published Opportunity object.

### `POST /api/opportunities/{id}/apply`
Submit candidate application with profile snapshot and optional cover note.
- **Request Body:** `{"opportunity_id": 1, "cover_note": "Passionate about robotics..."}`
- **Response (200 OK):** Application record with status `submitted`.

### `POST /api/opportunities/{id}/save`
Toggle save/bookmark status for an opportunity.
- **Response (200 OK):** `{"is_saved": true, "opportunity_id": 1}`

---

## 3. Opportunity Graph AI & Matching (`/api/matching`)

### `GET /api/matching/opportunities`
Returns ranked opportunities tailored to the authenticated user's profile with full explainability.
- **Response (200 OK):**
  ```json
  [
    {
      "opportunity": { "id": 1, "title": "Junior Full-Stack Engineer", ... },
      "match_score": 88,
      "matched_skills": ["React", "FastAPI", "SQL"],
      "missing_skills": ["Docker", "Kubernetes"],
      "breakdown": {
        "skill_alignment": 35.0,
        "goal_alignment": 20.0,
        "experience_alignment": 15.0,
        "industry_alignment": 10.0,
        "work_mode_alignment": 8.0
      },
      "reasons": [
        "Strong overlap in core web technologies (React, FastAPI, SQL)",
        "Role matches your stated goal: Full-Stack Software Engineer"
      ]
    }
  ]
  ```

### `GET /api/matching/graph`
Returns nodes and edges for rendering the interactive Opportunity Graph.
- **Response (200 OK):**
  ```json
  {
    "nodes": [
      { "id": "u-1", "label": "Alex Rivera", "type": "user" },
      { "id": "s-React", "label": "React", "type": "skill" },
      { "id": "o-1", "label": "Junior Full-Stack Engineer", "type": "opportunity" }
    ],
    "edges": [
      { "source": "u-1", "target": "s-React", "relationship": "HAS_SKILL" },
      { "source": "o-1", "target": "s-React", "relationship": "REQUIRES" }
    ]
  }
  ```

### `POST /api/matching/skill-gap`
Evaluates target job requirements against current user competencies.
- **Request Body:** `{"target_role": "Cloud DevOps Engineer", "target_skills": "Docker, Kubernetes, AWS, Terraform, CI/CD"}`
- **Response (200 OK):**
  ```json
  {
    "match_percentage": 40,
    "matched_skills": ["Docker", "CI/CD"],
    "missing_skills": ["Kubernetes", "AWS", "Terraform"],
    "recommended_focus": "Kubernetes & AWS Infrastructure as Code"
  }
  ```

---

## 4. Teammate & Co-Founder Finder (`/api/teammates`)

- `GET /api/teammates/projects`: List active collaboration initiatives.
- `POST /api/teammates/projects`: Post a project collaboration request with required roles and weekly commitment hours.
- `POST /api/teammates/projects/{id}/apply`: Request to join a project with candidate qualifications.
- `PATCH /api/teammates/requests/{id}/status`: Project owner accepts or declines teammate application.

---

## 5. Idea-to-Startup Validation Lab (`/api/startup-lab`)

- `POST /api/startup-lab/ideas`: Submits startup idea parameters and triggers 14-section validation synthesis.
- `GET /api/startup-lab/ideas`: Lists founder's saved startup validation reports.
- `GET /api/startup-lab/ideas/{id}`: Retrieves complete structured analysis JSON report.

---

## 6. Learning Roadmaps (`/api/roadmaps`)

- `POST /api/roadmaps/generate`: Creates sequenced learning milestones for missing target skills.
- `GET /api/roadmaps/my`: Fetches current roadmap with progress statistics.
- `PATCH /api/roadmaps/items/{id}/toggle`: Toggles item completion status and recalculates total completion percentage.

---

## 7. Role Dashboards & Reporting

- `GET /api/recruiter/applicants`: Recruiter pipeline view with candidate match scores.
- `PATCH /api/recruiter/applications/{id}/status`: Updates application status (`shortlisted`, `rejected`, etc.) with feedback note.
- `GET /api/college/analytics`: College placement analytics (total students, average readiness index, skill distribution).
- `GET /api/admin/stats`: System-wide statistics for platform administrators.

---

## 8. Alumni & Mentorship Module (`/api/alumni`, `/api/requests`, `/api/messages`)

- `GET /api/alumni`: Filterable directory of verified alumni mentors.
- `POST /api/messages/generate`: Generates cold outreach message drafts across 4 tones.
- `POST /api/requests`: Submits structured mentorship request to an alumnus.
- `PATCH /api/requests/{id}/status`: Mentor accepts with meeting details or declines.
