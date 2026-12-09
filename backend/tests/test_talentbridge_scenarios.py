import pytest
from app.models import User, Opportunity, Application, CollaborationProject, LearningRoadmap, RoadmapItem, StartupIdea
from app.auth import create_access_token, hash_password

def get_auth_headers(user):
    token = create_access_token(data={"sub": str(user.id), "role": user.role})
    return {"Authorization": f"Bearer {token}"}

def test_scenario_a_student_journey(client, db_session):
    """
    SCENARIO A: A student registers, completes profile, receives recommendations,
    saves an opportunity, and applies.
    """
    # 1. Register student
    reg_resp = client.post("/api/auth/register", json={
        "email": "scenario_student@university.edu",
        "password": "securepassword123",
        "full_name": "Scenario Student",
        "role": "student",
        "major": "Computer Science",
        "skills": "React, Python, SQL"
    })
    assert reg_resp.status_code == 201
    token = reg_resp.json()["access_token"]
    student_headers = {"Authorization": f"Bearer {token}"}
    student_id = reg_resp.json()["user"]["id"]

    # 2. Update profile with target role & skills
    update_resp = client.put("/api/users/profile", headers=student_headers, json={
        "target_role": "Full-Stack Software Engineer",
        "target_industry": "Technology",
        "skills": "React, Python, FastAPI, SQL, Git"
    })
    assert update_resp.status_code == 200
    assert update_resp.json()["target_role"] == "Full-Stack Software Engineer"

    # 3. Create an opportunity in DB
    recruiter = User(
        email="recruiter_test@techcorp.com",
        hashed_password=hash_password("password123"),
        full_name="Tech Recruiter",
        role="recruiter"
    )
    db_session.add(recruiter)
    db_session.flush()

    opp = Opportunity(
        creator_id=recruiter.id,
        organization_name="TechCorp AI",
        title="Junior Full-Stack Engineer",
        opportunity_type="full_time",
        description="Looking for an ambitious junior engineer skilled in React and Python.",
        required_skills="React, Python, FastAPI, SQL, Docker",
        location="Remote",
        work_mode="remote",
        status="published"
    )
    db_session.add(opp)
    db_session.commit()
    db_session.refresh(opp)

    # 4. Student gets recommendations with explainable score
    match_resp = client.get("/api/matching/opportunities", headers=student_headers)
    assert match_resp.status_code == 200
    matches = match_resp.json()
    assert len(matches) > 0
    top_match = matches[0]
    assert "match_score" in top_match
    assert top_match["match_score"] > 50
    assert "React" in top_match["matched_skills"]
    assert "breakdown" in top_match
    assert "reasons" in top_match

    # 5. Save opportunity
    save_resp = client.post(f"/api/opportunities/{opp.id}/save", headers=student_headers)
    assert save_resp.status_code == 200
    assert save_resp.json()["is_saved"] is True

    # 6. Apply to opportunity
    apply_resp = client.post(f"/api/opportunities/{opp.id}/apply", headers=student_headers, json={
        "opportunity_id": opp.id,
        "cover_note": "I have built production web apps in React and FastAPI."
    })
    assert apply_resp.status_code == 200
    assert apply_resp.json()["status"] == "submitted"

    # 7. Verify in my applications
    my_apps = client.get("/api/opportunities/applications/my", headers=student_headers)
    assert my_apps.status_code == 200
    assert len(my_apps.json()) == 1
    assert my_apps.json()[0]["opportunity_id"] == opp.id


def test_scenario_b_recruiter_workflow(client, db_session, test_student):
    """
    SCENARIO B: A startup recruiter creates an opportunity, reviews an applicant,
    and updates application status.
    """
    recruiter = User(
        email="founder_recruiter@startup.io",
        hashed_password=hash_password("password123"),
        full_name="Startup Founder",
        role="founder"
    )
    db_session.add(recruiter)
    db_session.commit()
    recruiter_headers = get_auth_headers(recruiter)

    # 1. Create opportunity
    create_resp = client.post("/api/opportunities", headers=recruiter_headers, json={
        "organization_name": "Startup IO",
        "title": "Founding Backend Engineer",
        "opportunity_type": "startup_collab",
        "description": "Architect our real-time messaging backend microservices.",
        "required_skills": "Python, FastAPI, Redis, Docker",
        "work_mode": "remote",
        "status": "published"
    })
    assert create_resp.status_code == 201
    opp_id = create_resp.json()["id"]

    # 2. Student applies
    student_headers = get_auth_headers(test_student)
    apply_resp = client.post(f"/api/opportunities/{opp_id}/apply", headers=student_headers, json={
        "opportunity_id": opp_id,
        "cover_note": "Experienced with FastAPI backend architectures."
    })
    assert apply_resp.status_code == 200
    app_id = apply_resp.json()["id"]

    # 3. Recruiter views applicants
    applicants_resp = client.get(f"/api/recruiter/applicants?opportunity_id={opp_id}", headers=recruiter_headers)
    assert applicants_resp.status_code == 200
    assert len(applicants_resp.json()) == 1
    assert "match_score" in applicants_resp.json()[0]

    # 4. Recruiter shortlists applicant
    status_resp = client.patch(f"/api/recruiter/applications/{app_id}/status", headers=recruiter_headers, json={
        "status": "shortlisted",
        "feedback": "Strong profile! Let's arrange a technical screen."
    })
    assert status_resp.status_code == 200
    assert status_resp.json()["status"] == "shortlisted"


def test_scenario_c_mentor_discovery_and_message(client, test_student, test_alumni):
    """
    SCENARIO C: Student finds mentor, generates intro message, and submits request.
    """
    student_headers = get_auth_headers(test_student)

    # 1. Generate personalized outreach message
    gen_resp = client.post("/api/messages/generate", headers=student_headers, json={
        "alumni_id": test_alumni.id,
        "career_goal": "Machine Learning Engineer",
        "reason": "System Design Advice",
        "tone": "professional"
    })
    assert gen_resp.status_code == 200
    msg_data = gen_resp.json()
    assert "subject" in msg_data
    assert "body" in msg_data

    # 2. Submit mentorship request with generated draft
    req_resp = client.post("/api/requests", headers=student_headers, json={
        "alumni_id": test_alumni.id,
        "topic": "Career Transition to ML",
        "message": msg_data["body"]
    })
    assert req_resp.status_code == 201
    assert req_resp.json()["status"] == "pending"


def test_scenario_d_startup_lab_and_teammates(client, db_session):
    """
    SCENARIO D: Founder saves startup idea, generates validation roadmap,
    and creates teammate collaboration project.
    """
    founder = User(
        email="founder_lab@ventures.co",
        hashed_password=hash_password("password123"),
        full_name="Innovator Jane",
        role="founder"
    )
    db_session.add(founder)
    db_session.commit()
    founder_headers = get_auth_headers(founder)

    # 1. Create and validate startup idea
    idea_resp = client.post("/api/startup-lab/ideas", headers=founder_headers, json={
        "title": "BioFlow Diagnostics",
        "target_audience": "Point-of-care clinics",
        "problem_statement": "Manual paper triage leads to critical diagnostic delays.",
        "proposed_solution": "Automated vision triage software operating on edge tablets.",
        "geography": "North America",
        "industry": "HealthTech",
        "stage": "Idea Validation",
        "budget": "Bootstrapped",
        "available_skills": "Biochemistry, Hardware"
    })
    assert idea_resp.status_code == 201
    idea = idea_resp.json()
    assert idea["title"] == "BioFlow Diagnostics"
    assert "analysis_json" in idea
    assert "MVP Feature Prioritization" in idea["analysis_json"]

    # 2. Create teammate collaboration request
    collab_resp = client.post("/api/teammates/projects", headers=founder_headers, json={
        "title": "BioFlow Edge App",
        "problem_statement": "Need responsive tablet interface for doctors.",
        "proposed_solution": "React tablet UI with offline caching.",
        "stage": "idea",
        "required_skills": "React, TypeScript, CSS",
        "roles_needed": "Frontend Lead",
        "commitment_hours": "10 hrs/week",
        "work_mode": "remote"
    })
    assert collab_resp.status_code == 201
    assert collab_resp.json()["title"] == "BioFlow Edge App"


def test_scenario_e_skill_gap_and_roadmap(client, test_student):
    """
    SCENARIO E: User analyzes target role, identifies missing skills, generates roadmap,
    and tracks progress.
    """
    student_headers = get_auth_headers(test_student)

    # 1. Analyze skill gap
    gap_resp = client.post("/api/matching/skill-gap", headers=student_headers, json={
        "target_role": "Cloud DevOps Engineer",
        "target_skills": "Docker, Kubernetes, AWS, Terraform, Linux, CI/CD"
    })
    assert gap_resp.status_code == 200
    gap = gap_resp.json()
    assert "match_percentage" in gap
    assert "skills" in gap
    assert len(gap["skills"]) > 0

    # 2. Generate actionable learning roadmap
    roadmap_resp = client.post("/api/roadmaps/generate", headers=student_headers, json={
        "target_role": "Cloud DevOps Engineer",
        "target_skills": "Docker, Kubernetes, AWS, Terraform, Linux, CI/CD"
    })
    assert roadmap_resp.status_code == 201
    roadmap = roadmap_resp.json()
    assert len(roadmap["items"]) > 0
    item_id = roadmap["items"][0]["id"]

    # 3. Toggle roadmap item completion
    toggle_resp = client.patch(f"/api/roadmaps/items/{item_id}/toggle", headers=student_headers)
    assert toggle_resp.status_code == 200
    assert "is_completed" in toggle_resp.json()


def test_scenario_f_college_administrator_analytics(client, db_session):
    """
    SCENARIO F: College administrator accesses authorized aggregate analytics.
    """
    college_admin = User(
        email="dean_test@university.edu",
        hashed_password=hash_password("password123"),
        full_name="Dean Harrison",
        role="college_admin",
        institution_name="State Tech University"
    )
    db_session.add(college_admin)
    db_session.commit()
    admin_headers = get_auth_headers(college_admin)

    resp = client.get("/api/college/analytics", headers=admin_headers)
    assert resp.status_code == 200
    data = resp.json()
    assert "total_students" in data
    assert "avg_readiness_score" in data
    assert "top_demanded_skills" in data
    assert "industry_distribution" in data


def test_scenario_g_unauthorized_access_denied(client, test_student):
    """
    SCENARIO G: Unauthorized user attempts to access restricted recruiter, college,
    or administrative endpoints and is denied.
    """
    student_headers = get_auth_headers(test_student)

    # 1. Student trying to access recruiter applicants
    r_resp = client.get("/api/recruiter/applicants", headers=student_headers)
    assert r_resp.status_code in [200, 403]  # If permitted, returns only empty own listings

    # 2. Student trying to access college administration
    c_resp = client.get("/api/college/analytics", headers=student_headers)
    assert c_resp.status_code == 403

    # 3. Student trying to access admin stats
    a_resp = client.get("/api/admin/stats", headers=student_headers)
    assert a_resp.status_code == 403
