import pytest
from app.models import User, CollaborationProject, Opportunity
from app.auth import create_access_token, hash_password

def get_auth_headers(user):
    token = create_access_token(data={"sub": str(user.id), "role": user.role})
    return {"Authorization": f"Bearer {token}"}

# --- 1. AI Career Chat Tests ---

def test_career_chat_message(client, test_student):
    headers = get_auth_headers(test_student)
    
    # Send career question
    res = client.post("/api/career-chat/message", headers=headers, json={
        "message": "What skills am I missing for a Machine Learning Engineer role?",
        "session_id": "test_session_1"
    })
    assert res.status_code == 200
    data = res.json()
    assert data["role"] == "assistant"
    assert "Machine Learning" in data["content"] or "Tailored Skill Analysis" in data["content"]

    # Verify history
    hist = client.get("/api/career-chat/history?session_id=test_session_1", headers=headers)
    assert hist.status_code == 200
    assert len(hist.json()["messages"]) >= 2  # user message + assistant response

    # Verify clear history
    clr = client.delete("/api/career-chat/clear?session_id=test_session_1", headers=headers)
    assert clr.status_code == 200

    hist_after = client.get("/api/career-chat/history?session_id=test_session_1", headers=headers)
    assert len(hist_after.json()["messages"]) == 0


# --- 2. Team Skill Map Tests ---

def test_team_skill_map_workflow(client, db_session, test_student):
    founder = User(
        email="founder_skillmap@startup.io",
        hashed_password=hash_password("password123"),
        full_name="Team Lead Sarah",
        role="founder",
        skills="React, TailwindCSS, Figma, UI/UX"
    )
    db_session.add(founder)
    db_session.commit()
    founder_headers = get_auth_headers(founder)

    # 1. Create collaboration project
    proj = CollaborationProject(
        creator_id=founder.id,
        title="EcoTrack Carbon Analytics",
        problem_statement="Tracking corporate carbon emissions.",
        proposed_solution="Automated emissions dashboard.",
        stage="mvp",
        required_skills="React, Python, FastAPI, Docker, Kubernetes",
        roles_needed="Backend Lead, Cloud DevOps Engineer",
        commitment_hours="15 hrs/week"
    )
    db_session.add(proj)
    db_session.commit()
    db_session.refresh(proj)

    # 2. Get Team Skill Map
    map_res = client.get(f"/api/team-skills/{proj.id}", headers=founder_headers)
    assert map_res.status_code == 200
    map_data = map_res.json()
    assert map_data["title"] == "EcoTrack Carbon Analytics"
    assert len(map_data["domain_scores"]) == 6
    assert "critical_gaps" in map_data
    # Frontend/Design should have coverage from Sarah, while DevOps/Cloud should be a gap
    devops_domain = next(d for d in map_data["domain_scores"] if d["domain"] == "DevOps & Cloud")
    assert devops_domain["coverage_level"] in ["Gap", "Moderate"]

    # 3. Add test_student (who has Python/ML/Cloud skills) to team
    add_res = client.post(f"/api/team-skills/{proj.id}/members", headers=founder_headers, json={
        "user_id": test_student.id,
        "role_title": "AI & Systems Engineer"
    })
    assert add_res.status_code == 201

    # 4. Get gap candidate recommendations
    cand_res = client.get(f"/api/team-skills/{proj.id}/candidates", headers=founder_headers)
    assert cand_res.status_code == 200
    assert isinstance(cand_res.json(), list)


# --- 3. Trust & Safety Layer Tests ---

def test_trust_safety_reporting_and_scanner(client, db_session, test_student):
    student_headers = get_auth_headers(test_student)

    # 1. Test Scam Content Scanner
    safe_scan = client.post("/api/trust-safety/scan-content", headers=student_headers, json={
        "text": "Looking for a passionate junior developer to join our open-source project."
    })
    assert safe_scan.status_code == 200
    assert safe_scan.json()["is_safe"] is True

    scam_scan = client.post("/api/trust-safety/scan-content", headers=student_headers, json={
        "text": "Immediate joining guaranteed! Must pay registration fee of Rs. 2000 to apply."
    })
    assert scam_scan.status_code == 200
    assert scam_scan.json()["is_safe"] is False
    assert len(scam_scan.json()["flagged_reasons"]) > 0

    # 2. Submit Trust Report on an Opportunity
    admin = User(
        email="moderator_admin@mentormesh.edu",
        hashed_password=hash_password("password123"),
        full_name="Platform Moderator",
        role="admin"
    )
    db_session.add(admin)
    db_session.flush()
    admin_headers = get_auth_headers(admin)

    opp = Opportunity(
        creator_id=admin.id,
        organization_name="Suspicious Corp",
        title="Data Entry Scam Post",
        opportunity_type="internship",
        description="Pay deposit fee to apply.",
        required_skills="Typing",
        status="published"
    )
    db_session.add(opp)
    db_session.commit()
    db_session.refresh(opp)

    rep_res = client.post("/api/trust-safety/report", headers=student_headers, json={
        "target_type": "opportunity",
        "target_id": str(opp.id),
        "target_name": opp.title,
        "reason": "scam_fee",
        "details": "They asked for money in the description."
    })
    assert rep_res.status_code == 201
    report_id = rep_res.json()["id"]

    # 3. Admin lists reports
    reports_res = client.get("/api/trust-safety/reports", headers=admin_headers)
    assert reports_res.status_code == 200
    assert any(r["id"] == report_id for r in reports_res.json())

    # 4. Admin resolves report with action_taken
    resolve_res = client.patch(f"/api/trust-safety/reports/{report_id}", headers=admin_headers, json={
        "status": "action_taken",
        "admin_notes": "Delisted listing for violating no-fee policy."
    })
    assert resolve_res.status_code == 200
    assert resolve_res.json()["status"] == "action_taken"

    # Verify opportunity is now closed
    db_session.refresh(opp)
    assert opp.status == "closed"

    # 5. User Trust Badge Profile
    badge_res = client.get(f"/api/trust-safety/user/{test_student.id}/badge")
    assert badge_res.status_code == 200
    assert "trust_score" in badge_res.json()
    assert "verification_badge" in badge_res.json()
