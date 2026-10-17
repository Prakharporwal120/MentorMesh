import json
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from ..database import get_db
from ..models import User, StartupIdea
from ..schemas import StartupIdeaCreate, StartupIdeaOut
from ..auth import get_current_user
from ..services.startup_validator import generate_startup_validation_report

router = APIRouter(prefix="/api/startup-lab", tags=["Idea-to-Startup Validation Lab"])

@router.get("/ideas", response_model=List[StartupIdeaOut])
def get_startup_ideas(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    ideas = db.query(StartupIdea).filter(StartupIdea.founder_id == current_user.id).order_by(desc(StartupIdea.created_at)).all()
    return ideas

@router.post("/ideas", response_model=StartupIdeaOut, status_code=status.HTTP_201_CREATED)
def create_and_analyze_startup_idea(
    payload: StartupIdeaCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    idea_dict = payload.model_dump()
    report = generate_startup_validation_report(idea_dict)

    new_idea = StartupIdea(
        founder_id=current_user.id,
        title=payload.title.strip(),
        target_audience=payload.target_audience.strip(),
        problem_statement=payload.problem_statement.strip(),
        proposed_solution=payload.proposed_solution.strip(),
        geography=payload.geography,
        industry=payload.industry,
        stage=payload.stage,
        budget=payload.budget,
        available_skills=payload.available_skills,
        analysis_json=json.dumps(report)
    )
    db.add(new_idea)
    db.commit()
    db.refresh(new_idea)
    return new_idea

@router.get("/ideas/{idea_id}", response_model=StartupIdeaOut)
def get_startup_idea(
    idea_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    idea = db.query(StartupIdea).filter(StartupIdea.id == idea_id).first()
    if not idea:
        raise HTTPException(status_code=404, detail="Startup idea not found")
    if idea.founder_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to access this startup idea")
    return idea

@router.delete("/ideas/{idea_id}")
def delete_startup_idea(
    idea_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    idea = db.query(StartupIdea).filter(StartupIdea.id == idea_id).first()
    if not idea:
        raise HTTPException(status_code=404, detail="Startup idea not found")
    if idea.founder_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to delete this startup idea")

    db.delete(idea)
    db.commit()
    return {"status": "deleted", "id": idea_id}
