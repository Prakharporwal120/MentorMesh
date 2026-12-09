import re
from typing import List, Optional
from .models import AlumniProfile, StudentProfile, User

def parse_list(val: Optional[str]) -> List[str]:
    if not val:
        return []
    items = re.split(r'[,;\n]+', val)
    return [i.strip() for i in items if i.strip()]

def format_alumni_dict(alumni_prof: AlumniProfile) -> dict:
    if not alumni_prof:
        return None
    user = alumni_prof.user
    return {
        "id": alumni_prof.id,
        "user_id": user.id if user else alumni_prof.user_id,
        "full_name": user.full_name if user else "Alumni Mentor",
        "email": user.email if user else "",
        "headline": (user.headline if user else None) or f"{alumni_prof.current_role} at {alumni_prof.company}",
        "bio": user.bio if user else None,
        "avatar_url": user.avatar_url if user else None,
        "company": alumni_prof.company,
        "current_role": alumni_prof.current_role,
        "industry": alumni_prof.industry,
        "graduation_year": alumni_prof.graduation_year,
        "degree": alumni_prof.degree,
        "location": alumni_prof.location,
        "linkedin_url": alumni_prof.linkedin_url,
        "years_of_experience": alumni_prof.years_of_experience or 1,
        "is_available_for_mentorship": alumni_prof.is_available_for_mentorship,
        "mentoring_interests": parse_list(alumni_prof.mentoring_interests),
        "skills": parse_list(alumni_prof.skills),
    }

def format_student_dict(student_prof: StudentProfile) -> dict:
    if not student_prof:
        return None
    user = student_prof.user
    return {
        "id": student_prof.id,
        "user_id": user.id if user else student_prof.user_id,
        "full_name": user.full_name if user else "Student",
        "email": user.email if user else "",
        "headline": user.headline if user else None,
        "bio": user.bio if user else None,
        "avatar_url": user.avatar_url if user else None,
        "major": student_prof.major,
        "graduation_year": student_prof.graduation_year,
        "career_goal": student_prof.career_goal,
        "target_industry": student_prof.target_industry,
        "skills_to_learn": parse_list(student_prof.skills_to_learn),
    }

def format_user_dict(user: User) -> dict:
    if not user:
        return None
    alumni_data = format_alumni_dict(user.alumni_profile) if user.alumni_profile else None
    student_data = format_student_dict(user.student_profile) if user.student_profile else None

    return {
        "id": user.id,
        "email": user.email,
        "full_name": user.full_name,
        "role": user.role,
        "headline": user.headline,
        "bio": user.bio,
        "avatar_url": user.avatar_url,
        "location": user.location,
        "remote_preference": user.remote_preference or "flexible",
        "is_public": user.is_public if user.is_public is not None else True,
        "institution_name": user.institution_name,
        "skills": user.skills,
        "experience_years": user.experience_years or 0,
        "target_role": user.target_role,
        "target_industry": user.target_industry,
        "career_goal": user.career_goal,
        "github_url": user.github_url,
        "portfolio_url": user.portfolio_url,
        "linkedin_url": user.linkedin_url,
        "subscription_tier": user.subscription_tier or "free",
        "is_verified": bool(user.is_verified),
        "trust_score": user.trust_score if user.trust_score is not None else 85,
        "verification_badge": user.verification_badge or "community_member",
        "created_at": user.created_at,
        "alumni_profile": alumni_data,
        "student_profile": student_data,
    }
