import re
from typing import Dict, Any, List
from sqlalchemy.orm import Session
from ..models import CollaborationProject, TeamMember, User

DOMAINS = {
    "Frontend & Mobile": [
        "react", "vue", "angular", "react native", "flutter", "swift",
        "kotlin", "javascript", "typescript", "tailwindcss", "css", "html"
    ],
    "Backend & Systems": [
        "python", "fastapi", "django", "node.js", "nodejs", "express", "go",
        "golang", "java", "c++", "rust", "postgresql", "sql", "redis", "mongodb"
    ],
    "AI, ML & Data Science": [
        "machine learning", "deep learning", "pytorch", "tensorflow", "nlp",
        "computer vision", "pandas", "data science", "llm", "transformers"
    ],
    "DevOps & Cloud": [
        "docker", "kubernetes", "aws", "gcp", "azure", "terraform",
        "ci/cd", "linux", "cloud architecture", "prometheus", "microservices"
    ],
    "UI/UX Design & Product": [
        "figma", "ui/ux", "product design", "wireframing", "user research",
        "prototyping", "design systems", "product management"
    ],
    "Business & Growth": [
        "marketing", "sales", "business development", "fundraising", "strategy",
        "growth hacking", "customer discovery", "finance", "pitching"
    ]
}

def parse_skills(raw: str) -> List[str]:
    if not raw:
        return []
    return [s.strip() for s in re.split(r'[,;\n]+', raw) if s.strip()]

def compute_team_skill_map(project: CollaborationProject, db: Session) -> Dict[str, Any]:
    """
    Computes collective skill coverage, domain radar metrics, and capability gaps for a team.
    """
    # 1. Gather all team members: Creator + accepted members
    team_users = []
    if project.creator:
        team_users.append({
            "id": 0,
            "user_id": project.creator.id,
            "full_name": project.creator.full_name,
            "role_title": "Project Lead / Founder",
            "skills": parse_skills(project.creator.skills),
            "avatar_url": project.creator.avatar_url
        })
    
    # Query attached team members
    members = db.query(TeamMember).filter(TeamMember.project_id == project.id).all()
    for m in members:
        if m.user:
            team_users.append({
                "id": m.id,
                "user_id": m.user.id,
                "full_name": m.user.full_name,
                "role_title": m.role_title,
                "skills": parse_skills(m.user.skills),
                "avatar_url": m.user.avatar_url
            })

    # Also include required skills declared by the project
    project_required = parse_skills(project.required_skills)

    # 2. Collect all distinct team skills (normalized lowercase)
    all_team_skills = set()
    for member in team_users:
        for s in member["skills"]:
            all_team_skills.add(s.lower())

    # 3. Evaluate domain coverage
    domain_scores = []
    critical_gaps = []

    for domain_name, domain_keywords in DOMAINS.items():
        matched = []
        missing = []
        for kw in domain_keywords:
            if kw in all_team_skills:
                matched.append(kw.title())
            else:
                # If project explicitly requires it or top domain skill
                if any(kw in req.lower() for req in project_required):
                    missing.append(kw.title())
        
        # Calculate coverage score
        if matched:
            ratio = len(matched) / min(len(domain_keywords), 5)
            score = min(int(ratio * 100), 100)
        else:
            score = 15 if any(kw in req.lower() for req in project_required for kw in domain_keywords) else 0

        # Coverage category
        if score >= 65:
            coverage_level = "Strong"
        elif score >= 35:
            coverage_level = "Moderate"
        else:
            coverage_level = "Gap"
            critical_gaps.append(domain_name)

        domain_scores.append({
            "domain": domain_name,
            "score": score,
            "matched_skills": matched[:6],
            "missing_skills": missing[:4] if missing else [k.title() for k in domain_keywords[:3] if k.title() not in matched],
            "coverage_level": coverage_level
        })

    # Overall readiness score: average of domain scores weighted by required skills
    if domain_scores:
        overall_readiness = int(sum(d["score"] for d in domain_scores) / len(domain_scores))
    else:
        overall_readiness = 20

    return {
        "project_id": project.id,
        "title": project.title,
        "domain_scores": domain_scores,
        "members": team_users,
        "overall_readiness": overall_readiness,
        "critical_gaps": critical_gaps
    }


def recommend_gap_candidates(project: CollaborationProject, db: Session, limit: int = 5) -> List[Dict[str, Any]]:
    """
    Finds platform users whose skills specifically fill the team's critical skill gaps.
    """
    team_data = compute_team_skill_map(project, db)
    existing_user_ids = {m["user_id"] for m in team_data["members"]}

    # Identify all missing keywords across gap domains
    target_keywords = set()
    for d in team_data["domain_scores"]:
        if d["coverage_level"] in ["Gap", "Moderate"]:
            for s in d["missing_skills"]:
                target_keywords.add(s.lower())

    if not target_keywords:
        target_keywords = {"docker", "kubernetes", "figma", "marketing", "pytorch"}

    # Search candidates
    all_candidates = db.query(User).filter(~User.id.in_(existing_user_ids)).all()
    scored_candidates = []

    for cand in all_candidates:
        cand_skills = parse_skills(cand.skills)
        cand_skills_lower = [s.lower() for s in cand_skills]
        
        # Calculate overlap with team gaps
        matching_gap_skills = [s for s in cand_skills if s.lower() in target_keywords]
        if matching_gap_skills:
            fit_score = min(int((len(matching_gap_skills) / 3.0) * 100), 98)
            scored_candidates.append({
                "user_id": cand.id,
                "full_name": cand.full_name,
                "role": cand.role,
                "headline": cand.headline or f"Skilled in {', '.join(matching_gap_skills[:2])}",
                "location": cand.location or "Remote",
                "fit_score": fit_score,
                "matching_skills": matching_gap_skills,
                "avatar_url": cand.avatar_url,
                "trust_score": cand.trust_score or 85,
                "verification_badge": cand.verification_badge or "community_member"
            })

    scored_candidates.sort(key=lambda x: x["fit_score"], reverse=True)
    return scored_candidates[:limit]
