from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from ..database import get_db
from ..models import User, CollaborationProject, CollaborationJoinRequest, Notification
from ..schemas import (
    CollaborationProjectCreate, CollaborationProjectOut,
    CollaborationJoinRequestCreate, CollaborationJoinRequestOut
)
from ..auth import get_current_user
from ..helpers import format_user_dict

router = APIRouter(prefix="/api/teammates", tags=["Teammate & Co-Founder Finder"])

def format_collab_out(proj: CollaborationProject, db: Session) -> dict:
    req_count = db.query(CollaborationJoinRequest).filter(CollaborationJoinRequest.project_id == proj.id).count()
    return {
        "id": proj.id,
        "creator_id": proj.creator_id,
        "title": proj.title,
        "problem_statement": proj.problem_statement,
        "proposed_solution": proj.proposed_solution,
        "stage": proj.stage,
        "required_skills": proj.required_skills,
        "roles_needed": proj.roles_needed,
        "commitment_hours": proj.commitment_hours,
        "work_mode": proj.work_mode,
        "status": proj.status,
        "created_at": proj.created_at,
        "creator": format_user_dict(proj.creator),
        "join_requests_count": req_count
    }

@router.get("/projects", response_model=List[CollaborationProjectOut])
def get_collaboration_projects(
    q: Optional[str] = None,
    stage: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(CollaborationProject).filter(CollaborationProject.status == "open")

    if q:
        search = f"%{q.strip()}%"
        query = query.filter(
            CollaborationProject.title.ilike(search) |
            CollaborationProject.problem_statement.ilike(search) |
            CollaborationProject.required_skills.ilike(search)
        )

    if stage and stage != "all":
        query = query.filter(CollaborationProject.stage == stage)

    projects = query.order_by(desc(CollaborationProject.created_at)).all()
    return [format_collab_out(p, db) for p in projects]

@router.post("/projects", response_model=CollaborationProjectOut, status_code=status.HTTP_201_CREATED)
def create_collaboration_project(
    payload: CollaborationProjectCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    new_proj = CollaborationProject(
        creator_id=current_user.id,
        title=payload.title.strip(),
        problem_statement=payload.problem_statement.strip(),
        proposed_solution=payload.proposed_solution.strip(),
        stage=payload.stage,
        required_skills=payload.required_skills.strip(),
        roles_needed=payload.roles_needed.strip(),
        commitment_hours=payload.commitment_hours,
        work_mode=payload.work_mode
    )
    db.add(new_proj)
    db.commit()
    db.refresh(new_proj)
    return format_collab_out(new_proj, db)

@router.get("/projects/{project_id}", response_model=CollaborationProjectOut)
def get_project_details(project_id: int, db: Session = Depends(get_db)):
    proj = db.query(CollaborationProject).filter(CollaborationProject.id == project_id).first()
    if not proj:
        raise HTTPException(status_code=404, detail="Collaboration project not found")
    return format_collab_out(proj, db)

@router.get("/projects/{project_id}/requests", response_model=List[CollaborationJoinRequestOut])
def get_project_join_requests(
    project_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    proj = db.query(CollaborationProject).filter(CollaborationProject.id == project_id).first()
    if not proj:
        raise HTTPException(status_code=404, detail="Collaboration project not found")
    if proj.creator_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to view requests for this project")

    requests = db.query(CollaborationJoinRequest).filter(CollaborationJoinRequest.project_id == project_id).all()
    return [{
        "id": r.id,
        "project_id": r.project_id,
        "applicant_id": r.applicant_id,
        "proposed_role": r.proposed_role,
        "message": r.message,
        "status": r.status,
        "created_at": r.created_at,
        "applicant": format_user_dict(r.applicant)
    } for r in requests]

@router.post("/projects/{project_id}/join", response_model=CollaborationJoinRequestOut)
def request_to_join_project(
    project_id: int,
    payload: CollaborationJoinRequestCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    proj = db.query(CollaborationProject).filter(CollaborationProject.id == project_id).first()
    if not proj:
        raise HTTPException(status_code=404, detail="Collaboration project not found")

    if proj.creator_id == current_user.id:
        raise HTTPException(status_code=400, detail="You cannot apply to your own collaboration project.")

    existing = db.query(CollaborationJoinRequest).filter(
        CollaborationJoinRequest.project_id == project_id,
        CollaborationJoinRequest.applicant_id == current_user.id
    ).first()

    if existing and existing.status == "pending":
        raise HTTPException(status_code=400, detail="You already have a pending join request for this project.")

    join_req = CollaborationJoinRequest(
        project_id=project_id,
        applicant_id=current_user.id,
        proposed_role=payload.proposed_role.strip(),
        message=payload.message.strip(),
        status="pending"
    )
    db.add(join_req)

    notif = Notification(
        user_id=proj.creator_id,
        title=f"New Teammate Request for {proj.title}",
        message=f"{current_user.full_name} wants to join as '{payload.proposed_role}'.",
        link="/teammates"
    )
    db.add(notif)
    db.commit()
    db.refresh(join_req)

    return {
        "id": join_req.id,
        "project_id": join_req.project_id,
        "applicant_id": join_req.applicant_id,
        "proposed_role": join_req.proposed_role,
        "message": join_req.message,
        "status": join_req.status,
        "created_at": join_req.created_at,
        "applicant": format_user_dict(current_user)
    }

@router.patch("/requests/{request_id}/status")
def update_join_request_status(
    request_id: int,
    status: str = Query(..., pattern="^(accepted|rejected)$"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    req = db.query(CollaborationJoinRequest).filter(CollaborationJoinRequest.id == request_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Join request not found")

    if req.project.creator_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to update this join request")

    req.status = status

    # Notify applicant
    notif = Notification(
        user_id=req.applicant_id,
        title=f"Teammate Request {status.capitalize()}",
        message=f"Your request to join '{req.project.title}' has been {status}.",
        link="/teammates"
    )
    db.add(notif)
    db.commit()
    return {"id": req.id, "status": req.status}
