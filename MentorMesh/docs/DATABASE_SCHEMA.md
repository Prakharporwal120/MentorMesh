# MentorMesh AI — Database Schema Reference

**Database Dialect:** SQLite (Local Development) / PostgreSQL Compatible (Production)  
**ORM Framework:** SQLAlchemy 2.0  
**Schema Version:** 2.0.0  

---

## 1. Entity Relationship Overview

```
       ┌───────────────┐
       │     users     │◄────────────────────────────────┐
       └───────┬───────┘                                 │
               │ 1                                       │ 1
        1:1 ┌──┴──┐ 1:N                                  │
    ┌───────▼─┐ ┌─▼──────────────┐             ┌─────────┴─────────┐
    │ alumni_ │ │ opportunities  │             │ collaboration_    │
    │ profiles│ └───────┬────────┘             │ projects          │
    └─────────┘         │ 1                    └─────────┬─────────┘
                        │                                │ 1
                        │ 1:N                            │ 1:N
               ┌────────▼────────┐             ┌─────────▼─────────┐
               │  applications   │             │ collaboration_    │
               └─────────────────┘             │ join_requests     │
                                               └───────────────────┘
```

---

## 2. Table Definitions

### 2.1 `users`
Core user account and professional identity table supporting all six roles.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | Integer | Primary Key, Auto-increment | Unique user identifier |
| `email` | String(255) | Unique, Not Null, Indexed | User login email |
| `hashed_password`| String(255) | Not Null | PBKDF2-HMAC-SHA256 hashed password |
| `full_name` | String(255) | Not Null | Display name |
| `role` | String(50) | Not Null, Default 'student' | Role: student, job_seeker, founder, mentor, recruiter, college_admin, admin |
| `headline` | String(255) | Nullable | Professional summary / tag |
| `bio` | Text | Nullable | Detailed biography |
| `avatar_url` | String(500) | Nullable | Image URL |
| `location` | String(100) | Nullable | City, State/Country |
| `remote_preference`| String(50)| Default 'flexible' | remote, hybrid, onsite, flexible |
| `institution_name`| String(255)| Nullable | University or College affiliation |
| `skills` | Text | Nullable | Comma-separated list of self-reported skills |
| `experience_years`| Integer | Default 0 | Years of professional experience |
| `target_role` | String(255) | Nullable | Aspirational job role |
| `target_industry`| String(255) | Nullable | Target industry sector |
| `career_goal` | Text | Nullable | Narrative career objective |
| `github_url` | String(255) | Nullable | GitHub profile link |
| `portfolio_url` | String(255) | Nullable | Personal website link |
| `linkedin_url` | String(255) | Nullable | LinkedIn link |
| `subscription_tier`| String(50)| Default 'free' | free, pro, institutional |
| `is_active` | Boolean | Default True | Account status |
| `created_at` | DateTime | Default utcnow | Account creation timestamp |

---

### 2.2 `alumni_profiles`
Specialized profile extension for graduated alumni and registered mentors.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | Integer | Primary Key | Unique mentor profile ID |
| `user_id` | Integer | Foreign Key (`users.id`), Unique | Owning user |
| `company` | String(255) | Nullable | Current employer |
| `job_title` | String(255) | Nullable | Current professional title |
| `industry` | String(100) | Nullable | Industry specialization |
| `graduation_year`| Integer | Nullable | University graduation year |
| `degree` | String(100) | Nullable | Degree obtained |
| `is_available` | Boolean | Default True | Available for mentorship requests |
| `max_monthly_mentees`| Integer| Default 3 | Mentorship capacity |

---

### 2.3 `opportunities`
Multi-type opportunity listings (jobs, internships, startup co-founding, projects).

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | Integer | Primary Key | Unique opportunity ID |
| `creator_id` | Integer | Foreign Key (`users.id`) | Recruiter / founder who posted listing |
| `organization_name`| String(255)| Not Null | Company / startup name |
| `title` | String(255) | Not Null, Indexed | Listing title |
| `opportunity_type`| String(50)| Not Null | full_time, internship, part_time, freelance, startup_collab, hackathon, research |
| `description` | Text | Not Null | Detailed role description |
| `required_skills` | Text | Not Null | Comma-separated required skills |
| `preferred_skills`| Text | Nullable | Comma-separated preferred skills |
| `experience_level`| String(50)| Default 'entry' | entry, mid, senior |
| `location` | String(100) | Default 'Remote' | Location requirement |
| `work_mode` | String(50) | Default 'remote' | remote, hybrid, onsite |
| `compensation` | String(100) | Nullable | Salary / stipend range or Equity |
| `status` | String(50) | Default 'published'| draft, published, closed |
| `created_at` | DateTime | Default utcnow | Publication timestamp |

---

### 2.4 `applications`
Submissions from candidates for opportunities.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | Integer | Primary Key | Application ID |
| `opportunity_id` | Integer | Foreign Key (`opportunities.id`) | Target opportunity |
| `applicant_id` | Integer | Foreign Key (`users.id`) | Submitting user |
| `cover_note` | Text | Nullable | Candidate note |
| `status` | String(50) | Default 'submitted' | submitted, under_review, shortlisted, interviewed, offered, rejected, withdrawn |
| `feedback` | Text | Nullable | Recruiter notes |
| `applied_at` | DateTime | Default utcnow | Submission date |

---

### 2.5 `saved_opportunities`
Bookmarked listings per user.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | Integer | Primary Key | Record ID |
| `user_id` | Integer | Foreign Key (`users.id`) | Bookmarking user |
| `opportunity_id` | Integer | Foreign Key (`opportunities.id`) | Saved opportunity |
| `saved_at` | DateTime | Default utcnow | Timestamp |

---

### 2.6 `mentorship_requests`
Formal 1-on-1 mentorship inquiry workflow between students and alumni mentors.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | Integer | Primary Key | Request ID |
| `student_id` | Integer | Foreign Key (`users.id`) | Inquiring student |
| `alumni_id` | Integer | Foreign Key (`users.id`) | Target mentor |
| `topic` | String(100) | Not Null | Discussion topic |
| `message` | Text | Not Null | Outreach letter |
| `status` | String(50) | Default 'pending' | pending, accepted, declined |
| `response_note` | Text | Nullable | Meeting instructions / notes from mentor |
| `created_at` | DateTime | Default utcnow | Request submission date |

---

### 2.7 `collaboration_projects` & `collaboration_join_requests`
Teammate and co-founder discovery entities.

- `collaboration_projects`: Stores project ideas, problem statement, required skills, roles needed, and time commitment.
- `collaboration_join_requests`: Tracks inbound teammate applications with candidate skills, cover message, and acceptance status.

---

### 2.8 `learning_roadmaps` & `roadmap_items`
Personalized skill-gap resolution pathways.

- `learning_roadmaps`: Tracks target role, total items, and completion percentage.
- `roadmap_items`: Stores specific skills to develop, priority (High/Medium/Low), estimated study hours, practical portfolio exercise idea, and completion status boolean.

---

### 2.9 `startup_ideas`
Validation lab records for founders storing structured business parameters and generated 14-section JSON analysis reports.

---

### 2.10 `projects`
Proof-of-Skill portfolio items demonstrating practical capability with title, demonstrated skills, GitHub repo link, and live demo link.

---

### 2.11 `notifications`
In-app alerts for application status updates, mentorship responses, and teammate requests with unread tracking.
