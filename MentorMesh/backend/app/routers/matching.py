from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc
from ..database import get_db
from ..models import User, Opportunity, AlumniProfile, Project, CollaborationProject, SavedOpportunity, Application
from ..schemas import OpportunityMatchOut, GraphDataOut, SkillGapAnalyzeRequest, SkillGapAnalyzeResponse
from ..auth import get_current_user
from ..services.matching_engine import score_opportunity, analyze_skill_gap, build_opportunity_graph
from .opportunities import format_opportunity_out

router = APIRouter(prefix="/api/matching", tags=["Opportunity Graph AI & Matching Engine"])

@router.get("/opportunities", response_model=List[OpportunityMatchOut])
def get_opportunity_recommendations(
    limit: int = Query(10, ge=1, le=50),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Returns AI-inspired explainable opportunity recommendations scored against the user's profile.
    """
    opportunities = db.query(Opportunity).filter(Opportunity.status == "published").all()
    user_projects = db.query(Project).filter(Project.user_id == current_user.id).all()

    scored_list = []
    for opp in opportunities:
        score_res = score_opportunity(current_user, opp, user_projects)
        opp_out = format_opportunity_out(opp, current_user, db)
        scored_list.append({
            "opportunity": opp_out,
            "match_score": score_res["match_score"],
            "matched_skills": score_res["matched_skills"],
            "missing_skills": score_res["missing_skills"],
            "breakdown": score_res["breakdown"],
            "reasons": score_res["reasons"]
        })

    # Sort descending by match score
    scored_list.sort(key=lambda x: x["match_score"], reverse=True)
    return scored_list[:limit]

@router.get("/graph", response_model=GraphDataOut)
def get_opportunity_graph(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Generates Opportunity Graph AI network visualization data.
    Relationships: User -> Skills -> Opportunities -> Mentors -> Teams
    """
    opportunities = db.query(Opportunity).filter(Opportunity.status == "published").limit(8).all()
    mentors = db.query(AlumniProfile).filter(AlumniProfile.is_available_for_mentorship == True).limit(6).all()
    projects = db.query(Project).filter(Project.user_id == current_user.id).limit(4).all()
    teams = db.query(CollaborationProject).filter(CollaborationProject.status == "open").limit(4).all()

    graph_data = build_opportunity_graph(current_user, opportunities, mentors, projects, teams)
    return graph_data

@router.post("/skill-gap", response_model=SkillGapAnalyzeResponse)
def analyze_gap(
    payload: SkillGapAnalyzeRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Skill-Gap Analyzer: compares user skills with target opportunity or target role.
    """
    opportunity = None
    if payload.opportunity_id:
        opportunity = db.query(Opportunity).filter(Opportunity.id == payload.opportunity_id).first()

    target_role = payload.target_role or (opportunity.title if opportunity else current_user.target_role or "Full-Stack Software Engineer")
    analysis = analyze_skill_gap(
        user=current_user,
        target_role=target_role,
        target_skills_str=payload.target_skills,
        opportunity=opportunity
    )
    return analysis
