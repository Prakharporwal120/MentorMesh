import re
from typing import List, Dict, Any, Tuple, Optional
from ..models import User, Opportunity, Project, CollaborationProject, AlumniProfile
from .semantic_matcher import semantic_similarity

def parse_skills(text: Optional[str]) -> List[str]:
    if not text:
        return []
    items = re.split(r'[,;\n/]+', text)
    cleaned = []
    for item in items:
        clean = item.strip()
        if clean and len(clean) > 1 and clean not in cleaned:
            cleaned.append(clean)
    return cleaned

def normalize_skill(skill: str) -> str:
    s = skill.strip().lower()
    # Normalize common abbreviations
    mappings = {
        "react.js": "react",
        "reactjs": "react",
        "node.js": "node",
        "nodejs": "node",
        "vue.js": "vue",
        "vuejs": "vue",
        "py": "python",
        "js": "javascript",
        "ts": "typescript",
        "ml": "machine learning",
        "ai": "artificial intelligence",
        "aws": "amazon web services",
        "gcp": "google cloud",
        "k8s": "kubernetes",
        "postgres": "postgresql",
    }
    return mappings.get(s, s)

def score_opportunity(
    user: User,
    opportunity: Opportunity,
    user_projects: Optional[List[Project]] = None
) -> Dict[str, Any]:
    """
    Explainable Opportunity Matching Engine
    Weights:
      - Skill alignment: 40%
      - Career-goal alignment: 12%
      - Profile-to-opportunity text relevance (TF-IDF cosine): 8%
      - Project / experience relevance: 15%
      - Industry alignment: 10%
      - Work-mode / location preference: 10%
      - Availability / readiness alignment: 5%
    Total: 100%
    """
    # 1. Parse user skills
    user_skill_strings = []
    if user.skills:
        user_skill_strings.extend(parse_skills(user.skills))
    if user.student_profile and user.student_profile.skills_to_learn:
        user_skill_strings.extend(parse_skills(user.student_profile.skills_to_learn))
    if user.alumni_profile and user.alumni_profile.skills:
        user_skill_strings.extend(parse_skills(user.alumni_profile.skills))
    
    # Include skills demonstrated in projects
    if user_projects:
        for p in user_projects:
            if p.skills_demonstrated:
                user_skill_strings.extend(parse_skills(p.skills_demonstrated))

    user_skills_norm = {normalize_skill(s): s for s in user_skill_strings}

    # Required skills from opportunity
    opp_skills = parse_skills(opportunity.required_skills)
    opp_skills_norm = {normalize_skill(s): s for s in opp_skills}

    matched_skills = []
    missing_skills = []

    for norm, orig in opp_skills_norm.items():
        found = False
        for u_norm in user_skills_norm:
            if norm == u_norm or norm in u_norm or u_norm in norm:
                found = True
                break
        if found:
            matched_skills.append(orig)
        else:
            missing_skills.append(orig)

    reasons = []

    # A. Skill Score (Max 40)
    if opp_skills:
        ratio = len(matched_skills) / len(opp_skills)
        skill_score = int(ratio * 40)
        if matched_skills:
            reasons.append(f"Strong overlap on {len(matched_skills)} required skills: {', '.join(matched_skills[:3])}")
        if missing_skills:
            reasons.append(f"Suggested skill gap to bridge: {', '.join(missing_skills[:2])}")
    else:
        skill_score = 30
        reasons.append("Open entry requirements matching your foundational skill profile")

    # B. Career goal alignment (max 12) + profile/opportunity TF-IDF relevance (max 8)
    career_goal_score = 5
    user_goal = ((user.target_role or "") + " " + (user.career_goal or "")).lower()
    opp_title = (opportunity.title or "").lower()
    opp_desc = (opportunity.description or "").lower()

    if user_goal.strip():
        keywords = [w for w in re.split(r'[\s,]+', user_goal) if len(w) > 3]
        matches = [kw for kw in keywords if kw in opp_title or kw in opp_desc]
        if matches:
            career_goal_score = 12
            reasons.append(f"Direct role alignment with your stated target: '{matches[0]}'")
        else:
            career_goal_score = 6
            reasons.append("Potentially adjacent to your stated career goal")
    else:
        career_goal_score = 7

    profile_text = " ".join([
        user.target_role or "", user.career_goal or "", user.headline or "",
        user.bio or "", user.skills or "",
    ])
    opportunity_text = " ".join([
        opportunity.title or "", opportunity.description or "",
        opportunity.required_skills or "", opportunity.organization_name or "",
    ])
    semantic_score = round(semantic_similarity(profile_text, opportunity_text) * 8)
    if semantic_score >= 4:
        reasons.append("Profile context is textually relevant to this opportunity")

    # C. Project & Practical Evidence Relevance (Max 15)
    project_score = 5
    if user_projects and len(user_projects) > 0:
        relevant_projects = 0
        for p in user_projects:
            p_text = (p.title + " " + p.description + " " + (p.skills_demonstrated or "")).lower()
            if any(s.lower() in p_text for s in matched_skills):
                relevant_projects += 1
        if relevant_projects > 0:
            project_score = 15
            reasons.append(f"Demonstrated practical evidence in {relevant_projects} portfolio project(s)")
        else:
            project_score = 10
            reasons.append("Existing portfolio shows active development readiness")
    else:
        project_score = 6

    # D. Industry Alignment (Max 10)
    industry_score = 4
    user_industry = ((user.target_industry or "") + " " + (user.student_profile.target_industry if user.student_profile else "")).lower()
    if user_industry.strip():
        opp_text = (opportunity.title + " " + opportunity.description + " " + opportunity.organization_name).lower()
        if any(w in opp_text for w in user_industry.split() if len(w) > 3):
            industry_score = 10
            reasons.append("Sector matches your preferred target industry")
        else:
            industry_score = 6
    else:
        industry_score = 7

    # E. Work-mode & Location Preference (Max 10)
    work_mode_score = 5
    user_pref = (user.remote_preference or "flexible").lower()
    opp_mode = (opportunity.work_mode or "remote").lower()

    if user_pref == "flexible" or user_pref == opp_mode:
        work_mode_score = 10
        reasons.append(f"Work format fits your preference ({opp_mode.capitalize()})")
    elif user_pref == "remote" and opp_mode == "hybrid":
        work_mode_score = 7
    elif user.location and opportunity.location and user.location.lower() in opportunity.location.lower():
        work_mode_score = 9
        reasons.append(f"Location match in {opportunity.location}")
    else:
        work_mode_score = 4

    # F. Availability & Profile Completeness (Max 5)
    avail_score = 3
    if user.headline and user.bio and (user.skills or user.student_profile or user.alumni_profile):
        avail_score = 5
    else:
        avail_score = 3

    total_score = min(100, max(15, skill_score + career_goal_score + semantic_score + project_score + industry_score + work_mode_score + avail_score))

    breakdown = {
        "skill_alignment": skill_score,
        "career_goal_alignment": career_goal_score,
        "semantic_relevance": semantic_score,
        "project_experience": project_score,
        "industry_alignment": industry_score,
        "work_mode_preference": work_mode_score,
        "availability_readiness": avail_score
    }

    return {
        "match_score": total_score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "breakdown": breakdown,
        "reasons": reasons[:4]
    }


def analyze_skill_gap(
    user: User,
    target_role: Optional[str] = None,
    target_skills_str: Optional[str] = None,
    opportunity: Optional[Opportunity] = None
) -> Dict[str, Any]:
    """
    Analyzes gap between user skills and target role or opportunity requirements.
    Generates structured, actionable items.
    """
    role_name = target_role or (opportunity.title if opportunity else "Full-Stack Engineer")
    
    # Target skills
    if target_skills_str:
        required = parse_skills(target_skills_str)
    elif opportunity:
        required = parse_skills(opportunity.required_skills)
    else:
        # Default skill expectations for popular roles
        role_map = {
            "full-stack": ["React", "Python", "FastAPI", "SQL", "Docker", "REST APIs", "Git"],
            "frontend": ["React", "JavaScript", "TypeScript", "CSS/HTML", "Responsive Design", "Testing"],
            "backend": ["Python", "FastAPI", "PostgreSQL", "System Design", "Docker", "Redis", "Security"],
            "ai": ["Python", "PyTorch", "Data Analysis", "Prompt Engineering", "SQL", "APIs", "Mathematics"],
            "product": ["Product Discovery", "Wireframing", "User Research", "Agile", "Analytics", "Roadmapping"],
        }
        matched_preset = None
        for k, v in role_map.items():
            if k in role_name.lower():
                matched_preset = v
                break
        required = matched_preset or ["Problem Solving", "System Design", "Python", "Cloud Services", "APIs", "Data Structures"]

    user_skill_strings = []
    if user.skills:
        user_skill_strings.extend(parse_skills(user.skills))
    if user.student_profile and user.student_profile.skills_to_learn:
        user_skill_strings.extend(parse_skills(user.student_profile.skills_to_learn))

    user_norm = {normalize_skill(s): s for s in user_skill_strings}

    skill_items = []
    matched_count = 0
    missing_count = 0

    for req in required:
        norm = normalize_skill(req)
        is_matched = False
        is_partial = False

        for u_norm in user_norm:
            if norm == u_norm:
                is_matched = True
                break
            elif norm in u_norm or u_norm in norm:
                is_partial = True
                break

        if is_matched:
            matched_count += 1
            skill_items.append({
                "skill": req,
                "status": "matched",
                "priority": "recommended",
                "estimated_hours": 0,
                "description": f"You have already listed proficiency in {req}. Solidify with practical projects."
            })
        elif is_partial:
            matched_count += 1
            skill_items.append({
                "skill": req,
                "status": "partial",
                "priority": "recommended",
                "estimated_hours": 8,
                "description": f"You have foundational exposure. Practice building an end-to-end module with {req}."
            })
        else:
            missing_count += 1
            skill_items.append({
                "skill": req,
                "status": "missing",
                "priority": "critical" if missing_count <= 2 else "recommended",
                "estimated_hours": 15,
                "description": f"High-demand requirement for {role_name}. Follow a focused tutorial & add a demo component."
            })

    total = len(required)
    match_pct = int((matched_count / total * 100)) if total > 0 else 0

    if match_pct >= 80:
        recommendation = f"Exceptional alignment ({match_pct}%). You are ready to apply for {role_name} roles now!"
    elif match_pct >= 50:
        recommendation = f"Strong baseline ({match_pct}%). Bridging 1 or 2 critical gaps will significantly boost interview callbacks."
    else:
        recommendation = f"Early progression ({match_pct}%). Focus on the top 2 critical skills below to fast-track qualification."

    return {
        "target_role": role_name,
        "match_percentage": match_pct,
        "total_required": total,
        "matched_count": matched_count,
        "missing_count": missing_count,
        "skills": skill_items,
        "recommendation": recommendation
    }


def build_opportunity_graph(
    user: User,
    opportunities: List[Opportunity],
    mentors: List[AlumniProfile],
    projects: List[Project],
    collab_projects: List[CollaborationProject]
) -> Dict[str, Any]:
    """
    Constructs an interactive Node-and-Edge relationship graph:
    People -> Skills -> Interests -> Projects -> Opportunities -> Mentors -> Teams -> Startups
    """
    nodes = []
    edges = []
    added_nodes = set()

    def add_node(node_id: str, label: str, node_type: str, subtext: str = None, category: str = None):
        if node_id not in added_nodes:
            added_nodes.add(node_id)
            nodes.append({
                "id": node_id,
                "label": label,
                "type": node_type,
                "subtext": subtext,
                "category": category
            })

    def add_edge(edge_id: str, source: str, target: str, relationship: str):
        edges.append({
            "id": edge_id,
            "source": source,
            "target": target,
            "relationship": relationship
        })

    # 1. User Root Node
    user_node_id = f"user_{user.id}"
    add_node(user_node_id, user.full_name, "user", user.headline or user.role.capitalize())

    # 2. User Skills
    user_skills = parse_skills(user.skills)
    for idx, s in enumerate(user_skills[:6]):
        s_id = f"skill_{normalize_skill(s)}"
        add_node(s_id, s, "skill", "Verified / Declared Skill", "technical")
        add_edge(f"e_u_s_{idx}", user_node_id, s_id, "has_skill")

    # 3. User Portfolio Projects
    for p in projects[:3]:
        p_id = f"project_{p.id}"
        add_node(p_id, p.title, "project", "Portfolio Proof", "evidence")
        add_edge(f"e_u_p_{p.id}", user_node_id, p_id, "built_project")
        for s in parse_skills(p.skills_demonstrated)[:3]:
            s_id = f"skill_{normalize_skill(s)}"
            add_node(s_id, s, "skill", "Project Skill", "technical")
            add_edge(f"e_p_s_{p.id}_{normalize_skill(s)}", p_id, s_id, "demonstrates_skill")

    # 4. Relevant Opportunities
    for opp in opportunities[:4]:
        opp_id = f"opp_{opp.id}"
        add_node(opp_id, opp.title, "opportunity", opp.organization_name, opp.opportunity_type)
        add_edge(f"e_u_opp_{opp.id}", user_node_id, opp_id, "matches_opportunity")
        for s in parse_skills(opp.required_skills)[:3]:
            s_id = f"skill_{normalize_skill(s)}"
            add_node(s_id, s, "skill", "Required Skill", "technical")
            add_edge(f"e_opp_s_{opp.id}_{normalize_skill(s)}", opp_id, s_id, "requires_skill")

    # 5. Relevant Mentors
    for m in mentors[:3]:
        m_id = f"mentor_{m.id}"
        m_user = m.user
        m_name = m_user.full_name if m_user else "Mentor"
        add_node(m_id, m_name, "mentor", f"{m.current_role} @ {m.company}", m.industry)
        add_edge(f"e_u_m_{m.id}", user_node_id, m_id, "recommended_mentor")
        for s in parse_skills(m.skills)[:2]:
            s_id = f"skill_{normalize_skill(s)}"
            add_node(s_id, s, "skill", "Mentor Expertise", "technical")
            add_edge(f"e_m_s_{m.id}_{normalize_skill(s)}", m_id, s_id, "offers_guidance_in")

    # 6. Collaboration Teams / Startups
    for cp in collab_projects[:2]:
        cp_id = f"team_{cp.id}"
        add_node(cp_id, cp.title, "team", f"Stage: {cp.stage.upper()}", "startup")
        add_edge(f"e_u_cp_{cp.id}", user_node_id, cp_id, "potential_teammate")
        for s in parse_skills(cp.required_skills)[:2]:
            s_id = f"skill_{normalize_skill(s)}"
            add_node(s_id, s, "skill", "Needed Capability", "technical")
            add_edge(f"e_cp_s_{cp.id}_{normalize_skill(s)}", cp_id, s_id, "seeking_role_skill")

    return {
        "nodes": nodes,
        "edges": edges
    }
