from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, AlumniProfile, StudentProfile
from ..schemas import UserRegister, UserLogin, TokenResponse, UserOut
from ..auth import hash_password, verify_password, create_access_token, get_current_user
from ..helpers import format_user_dict

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(payload: UserRegister, db: Session = Depends(get_db)):
    # Check if user already exists
    existing = db.query(User).filter(User.email == payload.email.lower().strip()).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists."
        )

    # Normalize role
    role = payload.role
    if role == "mentor":
        role = "mentor"

    # Create User
    new_user = User(
        email=payload.email.lower().strip(),
        hashed_password=hash_password(payload.password),
        full_name=payload.full_name.strip(),
        role=role,
        headline=payload.headline,
        bio=payload.bio,
        location=payload.location or "San Francisco, CA",
        remote_preference=payload.remote_preference or "flexible",
        institution_name=payload.institution_name,
        skills=payload.skills or "Problem Solving, Communication, Teamwork",
        experience_years=payload.experience_years or 0,
        target_role=payload.target_role or "Software Engineer",
        target_industry=payload.target_industry or "Technology",
        career_goal=payload.career_goal or "Accelerate high-impact career growth"
    )
    db.add(new_user)
    db.flush()

    # Create associated role profile
    if role in ["alumni", "mentor"]:
        alumni_prof = AlumniProfile(
            user_id=new_user.id,
            company=payload.company or "Tech Ventures Inc.",
            current_role=payload.current_role or "Senior Specialist",
            industry=payload.industry or "Technology",
            graduation_year=payload.alumni_grad_year or 2021,
            degree=payload.degree or "Bachelor's in Computer Science",
            location=payload.location or "San Francisco, CA",
            linkedin_url=payload.linkedin_url,
            years_of_experience=payload.years_of_experience or 3,
            is_available_for_mentorship=True,
            mentoring_interests=payload.mentoring_interests or "Career Guidance, Mock Interviews, Architecture",
            skills=payload.skills or "Python, React, System Design, Cloud"
        )
        db.add(alumni_prof)
    else:
        student_prof = StudentProfile(
            user_id=new_user.id,
            major=payload.major or "Computer Science",
            graduation_year=payload.student_grad_year or 2026,
            career_goal=payload.career_goal or "Full-Stack Software Engineer",
            target_industry=payload.target_industry or "Technology",
            skills_to_learn=payload.skills_to_learn or payload.skills or "React, Python, FastAPI, SQL"
        )
        db.add(student_prof)

    db.commit()
    db.refresh(new_user)

    access_token = create_access_token(data={"sub": str(new_user.id), "role": new_user.role})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": format_user_dict(new_user)
    }

@router.post("/login", response_model=TokenResponse)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email.lower().strip()).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password. Please check your credentials.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token = create_access_token(data={"sub": str(user.id), "role": user.role})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": format_user_dict(user)
    }

@router.post("/demo-login/{role_name}", response_model=TokenResponse)
def demo_fast_login(role_name: str, db: Session = Depends(get_db)):
    """
    1-Click Fast Login for evaluator testing.
    Supports: student, professional, founder, mentor, alumni, recruiter, college_admin, admin
    """
    role_map = {
        "student": "student@mentormesh.edu",
        "professional": "alex.chen@mentormesh.edu",
        "founder": "sarah.founder@mentormesh.edu",
        "mentor": "elena.mentor@mentormesh.edu",
        "alumni": "marcus.vance@mentormesh.edu",
        "recruiter": "recruiter@mentormesh.edu",
        "college_admin": "dean.sharma@mentormesh.edu",
        "admin": "admin@mentormesh.edu"
    }
    
    target_email = role_map.get(role_name.lower())
    user = None
    if target_email:
        user = db.query(User).filter(User.email == target_email).first()

    if not user:
        # Fallback to any user matching role
        target_role = "alumni" if role_name in ["mentor", "alumni"] else role_name
        user = db.query(User).filter(User.role == target_role).first()

    if not user:
        # Fallback to first user in database
        user = db.query(User).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"No demo user found for role '{role_name}'. Please ensure database is seeded."
        )

    access_token = create_access_token(data={"sub": str(user.id), "role": user.role})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": format_user_dict(user)
    }

@router.get("/me", response_model=UserOut)
def get_current_user_profile(current_user: User = Depends(get_current_user)):
    return format_user_dict(current_user)
