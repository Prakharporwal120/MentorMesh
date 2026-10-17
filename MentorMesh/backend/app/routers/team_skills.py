from typing import List, Optional, Dict, Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, CollaborationProject, TeamMember
from ..schemas import TeamSkillMapOut, TeamMemberAddIn, TeamMemberOut
from ..auth import get_current_user
from ..services.team_skill_mapper import compute_team_skill_map, recommend_gap_candidates, parse_skills

router = APIRouter(prefix="/api/team-skills", tags=["Team Skill Map"])

@router.get("/projects")
def list_user_teams(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Lists collaboration projects relevant to the current user (created, joined, or all open)."""
    # Projects created by user
    created = db.query(CollaborationProject).filter(CollaborationProject.creator_id == current_user.id).all()
    # All open projects for exploration
    all_open = db.query(CollaborationProject).filter(CollaborationProject.status == "open").limit(10).all()
    
    seen_ids = set()
    result = []
    for p in created + all_open:
        if p.id not in seen_ids:
            seen_ids.add(p.id)
            result.append({
                "id": p.id,
                "title": p.title,
                "stage": p.stage,
                "roles_needed": p.roles_needed,
                "is_creator": p.creator_id == current_user.id,
                "creator_name": p.creator.full_name if p.creator else "Founder"
            })
    return result


@router.get("/{project_id}", response_model=TeamSkillMapOut)
def get_project_skill_map(
    project_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Calculates and returns the Team Skill Map and domain coverage metrics."""
    project = db.query(CollaborationProject).filter(CollaborationProject.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Collaboration project not found.")

    return compute_team_skill_map(project, db)


@router.post("/{project_id}/members", status_code=status.HTTP_201_CREATED)
def add_team_member(
    project_id: int,
    payload: TeamMemberAddIn,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Adds a member to the project team roster."""
    project = db.query(CollaborationProject).filter(CollaborationProject.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found.")

    # Only project creator or admin can add members
    if project.creator_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only the project creator can add team members.")

    target_user = db.query(User).filter(User.id == payload.user_id).first()
    if not target_user:
        raise HTTPException(status_code=404, detail="User not found.")

    # Check if already a member
    existing = db.query(TeamMember).filter(
        TeamMember.project_id == project_id,
        TeamMember.user_id == payload.user_id
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="This user is already a member of this team.")

    new_member = TeamMember(
        project_id=project_id,
        user_id=payload.user_id,
        role_title=payload.role_title
    )
    db.add(new_member)
    db.commit()
    db.refresh(new_member)

    return {
        "message": f"{target_user.full_name} added to team roster",
        "member_id": new_member.id,
        "role_title": new_member.role_title
    }


@router.delete("/{project_id}/members/{user_id}")
def remove_team_member(
    project_id: int,
    user_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Removes a member from the team roster."""
    project = db.query(CollaborationProject).filter(CollaborationProject.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found.")

    if project.creator_id != current_user.id and current_user.id != user_id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to remove this team member.")

    member = db.query(TeamMember).filter(
        TeamMember.project_id == project_id,
        TeamMember.user_id == user_id
    ).first()
    if not member:
        raise HTTPException(status_code=404, detail="Team member record not found.")

    db.delete(member)
    db.commit()
    return {"message": "Team member removed successfully"}


@router.get("/{project_id}/candidates")
def get_team_gap_candidates(
    project_id: int,
    limit: Optional[int] = 5,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Finds candidates across the platform who possess skills closing the team's critical skill gaps."""
    project = db.query(CollaborationProject).filter(CollaborationProject.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found.")

    return recommend_gap_candidates(project, db, limit=limit)
