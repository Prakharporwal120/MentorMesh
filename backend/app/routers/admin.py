from typing import List
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, Opportunity, Application, MentorshipRequest, CollaborationProject, StartupIdea, AuditEvent
from ..schemas import AdminStatsOut, UserOut
from ..auth import get_current_user
from ..helpers import format_user_dict
from ..seed_data import seed_database

router = APIRouter(prefix="/api/admin", tags=["Administration & Moderation"])

@router.get("/stats", response_model=AdminStatsOut)
def get_admin_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Platform administrator privileges required.")

    return {
        "total_users": db.query(User).count(),
        "total_opportunities": db.query(Opportunity).count(),
        "total_applications": db.query(Application).count(),
        "total_mentorship_requests": db.query(MentorshipRequest).count(),
        "total_collaboration_projects": db.query(CollaborationProject).count(),
        "total_startup_ideas": db.query(StartupIdea).count()
    }

@router.get("/users", response_model=List[UserOut])
def get_all_users(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Platform administrator privileges required.")

    users = db.query(User).all()
    return [format_user_dict(u) for u in users]

@router.patch("/users/{user_id}/role")
def update_user_role(
    user_id: int,
    new_role: str = Query(..., pattern="^(student|professional|founder|mentor|alumni|recruiter|college_admin|admin)$"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Platform administrator privileges required.")

    target = db.query(User).filter(User.id == user_id).first()
    if not target:
        raise HTTPException(status_code=404, detail="User not found")

    target.role = new_role
    db.commit()
    return {"id": target.id, "email": target.email, "role": target.role}

@router.post("/reset-demo")
def reset_demo_ecosystem(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Platform administrator privileges required.")

    seed_database(db, force=True)
    return {"status": "success", "message": "MentorMesh AI demo ecosystem reset and re-seeded successfully."}
