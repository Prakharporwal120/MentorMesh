from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from ..database import get_db
from ..models import User, Project
from ..schemas import ProjectCreate, ProjectOut
from ..auth import get_current_user

router = APIRouter(prefix="/api/portfolio", tags=["Proof-of-Skill Portfolio"])

@router.get("", response_model=List[ProjectOut])
def get_my_portfolio(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    projects = db.query(Project).filter(Project.user_id == current_user.id).order_by(desc(Project.created_at)).all()
    return projects

@router.get("/user/{user_id}", response_model=List[ProjectOut])
def get_user_portfolio(
    user_id: int,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if not user.is_public:
        raise HTTPException(status_code=403, detail="This user profile is marked private")

    projects = db.query(Project).filter(Project.user_id == user_id).order_by(desc(Project.created_at)).all()
    return projects

@router.post("", response_model=ProjectOut, status_code=status.HTTP_201_CREATED)
def add_portfolio_project(
    payload: ProjectCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    new_project = Project(
        user_id=current_user.id,
        title=payload.title.strip(),
        description=payload.description.strip(),
        skills_demonstrated=payload.skills_demonstrated.strip(),
        role_contribution=payload.role_contribution,
        repo_url=payload.repo_url,
        live_url=payload.live_url,
        completion_date=payload.completion_date,
        verified=False  # Only verified when code checks or admin review passes
    )
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    return new_project

@router.delete("/{project_id}")
def delete_portfolio_project(
    project_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    if project.user_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to delete this project")

    db.delete(project)
    db.commit()
    return {"status": "deleted", "id": project_id}
