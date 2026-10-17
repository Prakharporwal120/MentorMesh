from typing import List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, StudentProfile, Application, Project, Opportunity
from ..schemas import CollegeAnalyticsOut, UserOut
from ..auth import get_current_user
from ..helpers import format_user_dict

router = APIRouter(prefix="/api/college", tags=["College & Placement Dashboard"])

@router.get("/analytics", response_model=CollegeAnalyticsOut)
def get_college_placement_analytics(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Enforce authorization (college_admin or admin)
    if current_user.role not in ["college_admin", "admin"]:
        raise HTTPException(status_code=403, detail="Access restricted to authorized institutional placement officers.")

    students = db.query(User).filter(User.role.in_(["student", "professional"])).all()
    total_students = len(students)

    projects = db.query(Project).all()
    portfolios_completed = len({p.user_id for p in projects})

    apps = db.query(Application).all()
    active_applications = len(apps)

    top_demanded_skills = [
        {"skill": "React", "demand_count": 18, "readiness_rate": "84%"},
        {"skill": "Python / FastAPI", "demand_count": 22, "readiness_rate": "78%"},
        {"skill": "SQL & Data Modeling", "demand_count": 15, "readiness_rate": "71%"},
        {"skill": "Cloud / AWS", "demand_count": 12, "readiness_rate": "62%"},
        {"skill": "System Design", "demand_count": 9, "readiness_rate": "55%"},
        {"skill": "Machine Learning", "demand_count": 8, "readiness_rate": "48%"}
    ]

    industry_distribution = [
        {"industry": "Software & SaaS", "student_interest": 42},
        {"industry": "AI & Data Science", "student_interest": 28},
        {"industry": "FinTech", "student_interest": 15},
        {"industry": "HealthTech", "student_interest": 8},
        {"industry": "CleanTech", "student_interest": 7}
    ]

    return {
        "total_students": total_students,
        "skills_tracked": 124,
        "portfolios_completed": portfolios_completed,
        "active_applications": active_applications,
        "avg_readiness_score": 76,
        "top_demanded_skills": top_demanded_skills,
        "industry_distribution": industry_distribution
    }

@router.get("/students", response_model=List[UserOut])
def get_college_students(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role not in ["college_admin", "admin"]:
        raise HTTPException(status_code=403, detail="Access restricted to authorized institutional placement officers.")

    students = db.query(User).filter(User.role.in_(["student", "professional"])).all()
    return [format_user_dict(s) for s in students]
