from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import or_, desc
from ..database import get_db
from ..models import User, Opportunity, Application, SavedOpportunity, Notification
from ..schemas import (
    OpportunityCreate, OpportunityUpdate, OpportunityOut,
    ApplicationCreate, ApplicationOut
)
from ..auth import get_current_user
from ..helpers import format_user_dict

router = APIRouter(prefix="/api/opportunities", tags=["Opportunities"])

def format_opportunity_out(opp: Opportunity, current_user: Optional[User] = None, db: Optional[Session] = None) -> dict:
    is_saved = False
    has_applied = False
    if current_user and db:
        is_saved = db.query(SavedOpportunity).filter(
            SavedOpportunity.user_id == current_user.id,
            SavedOpportunity.opportunity_id == opp.id
        ).first() is not None
        has_applied = db.query(Application).filter(
            Application.applicant_id == current_user.id,
            Application.opportunity_id == opp.id
        ).first() is not None

    return {
        "id": opp.id,
        "creator_id": opp.creator_id,
        "organization_name": opp.organization_name,
        "title": opp.title,
        "opportunity_type": opp.opportunity_type,
        "description": opp.description,
        "required_skills": opp.required_skills,
        "preferred_experience": opp.preferred_experience,
        "location": opp.location,
        "work_mode": opp.work_mode,
        "compensation": opp.compensation,
        "deadline": opp.deadline,
        "eligibility": opp.eligibility,
        "status": opp.status,
        "is_featured": opp.is_featured,
        "created_at": opp.created_at,
        "updated_at": opp.updated_at,
        "is_saved": is_saved,
        "has_applied": has_applied
    }

@router.get("", response_model=List[OpportunityOut])
def get_opportunities(
    q: Optional[str] = None,
    opportunity_type: Optional[str] = None,
    work_mode: Optional[str] = None,
    skill: Optional[str] = None,
    status_filter: Optional[str] = "published",
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    query = db.query(Opportunity)

    if status_filter and status_filter != "all":
        query = query.filter(Opportunity.status == status_filter)

    if q:
        search = f"%{q.strip()}%"
        query = query.filter(
            or_(
                Opportunity.title.ilike(search),
                Opportunity.organization_name.ilike(search),
                Opportunity.description.ilike(search),
                Opportunity.required_skills.ilike(search)
            )
        )

    if opportunity_type and opportunity_type != "all":
        query = query.filter(Opportunity.opportunity_type == opportunity_type)

    if work_mode and work_mode != "all":
        query = query.filter(Opportunity.work_mode == work_mode)

    if skill and skill != "all":
        query = query.filter(Opportunity.required_skills.ilike(f"%{skill.strip()}%"))

    # Order featured listings first, then recent
    results = query.order_by(desc(Opportunity.is_featured), desc(Opportunity.created_at))\
                   .offset((page - 1) * limit).limit(limit).all()

    return [format_opportunity_out(opp, None, db) for opp in results]

@router.get("/saved/all", response_model=List[OpportunityOut])
def get_saved_opportunities(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    saved_records = db.query(SavedOpportunity).filter(SavedOpportunity.user_id == current_user.id).all()
    opps = [s.opportunity for s in saved_records if s.opportunity]
    return [format_opportunity_out(opp, current_user, db) for opp in opps]

@router.get("/{opportunity_id}", response_model=OpportunityOut)
def get_opportunity(
    opportunity_id: int,
    db: Session = Depends(get_db)
):
    opp = db.query(Opportunity).filter(Opportunity.id == opportunity_id).first()
    if not opp:
        raise HTTPException(status_code=404, detail="Opportunity not found")
    return format_opportunity_out(opp, None, db)

@router.post("", response_model=OpportunityOut, status_code=status.HTTP_201_CREATED)
def create_opportunity(
    payload: OpportunityCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Verify permission (recruiters, founders, mentors, admins)
    allowed_roles = ["recruiter", "founder", "mentor", "alumni", "admin", "college_admin"]
    if current_user.role not in allowed_roles:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your current account role is not authorized to publish opportunity listings."
        )

    new_opp = Opportunity(
        creator_id=current_user.id,
        organization_name=payload.organization_name.strip(),
        title=payload.title.strip(),
        opportunity_type=payload.opportunity_type,
        description=payload.description.strip(),
        required_skills=payload.required_skills.strip(),
        preferred_experience=payload.preferred_experience,
        location=payload.location,
        work_mode=payload.work_mode,
        compensation=payload.compensation,
        deadline=payload.deadline,
        eligibility=payload.eligibility,
        status=payload.status,
        is_featured=payload.is_featured
    )
    db.add(new_opp)
    db.commit()
    db.refresh(new_opp)
    return format_opportunity_out(new_opp, current_user, db)

@router.put("/{opportunity_id}", response_model=OpportunityOut)
def update_opportunity(
    opportunity_id: int,
    payload: OpportunityUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    opp = db.query(Opportunity).filter(Opportunity.id == opportunity_id).first()
    if not opp:
        raise HTTPException(status_code=404, detail="Opportunity not found")

    if opp.creator_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to edit this opportunity listing")

    update_data = payload.model_dump(exclude_unset=True)
    for field, val in update_data.items():
        setattr(opp, field, val)

    db.commit()
    db.refresh(opp)
    return format_opportunity_out(opp, current_user, db)

@router.post("/{opportunity_id}/save")
def toggle_save_opportunity(
    opportunity_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    opp = db.query(Opportunity).filter(Opportunity.id == opportunity_id).first()
    if not opp:
        raise HTTPException(status_code=404, detail="Opportunity not found")

    existing = db.query(SavedOpportunity).filter(
        SavedOpportunity.user_id == current_user.id,
        SavedOpportunity.opportunity_id == opportunity_id
    ).first()

    if existing:
        db.delete(existing)
        db.commit()
        return {"status": "unsaved", "is_saved": False}
    else:
        new_save = SavedOpportunity(user_id=current_user.id, opportunity_id=opportunity_id)
        db.add(new_save)
        db.commit()
        return {"status": "saved", "is_saved": True}

@router.post("/{opportunity_id}/apply", response_model=ApplicationOut)
def apply_to_opportunity(
    opportunity_id: int,
    payload: ApplicationCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    opp = db.query(Opportunity).filter(Opportunity.id == opportunity_id).first()
    if not opp:
        raise HTTPException(status_code=404, detail="Opportunity not found")

    if opp.status != "published":
        raise HTTPException(status_code=400, detail="This listing is no longer accepting applications.")

    # Check for duplicate pending/active application
    existing = db.query(Application).filter(
        Application.applicant_id == current_user.id,
        Application.opportunity_id == opportunity_id
    ).first()
    if existing:
        if existing.status != "withdrawn":
            raise HTTPException(
                status_code=400,
                detail=f"You have already applied for this opportunity (Status: {existing.status})."
            )
        else:
            # Reapply
            existing.status = "submitted"
            existing.cover_note = payload.cover_note
            db.commit()
            db.refresh(existing)
            return existing

    app_record = Application(
        opportunity_id=opportunity_id,
        applicant_id=current_user.id,
        cover_note=payload.cover_note,
        status="submitted"
    )
    db.add(app_record)

    # Notify creator
    notif = Notification(
        user_id=opp.creator_id,
        title=f"New Applicant for {opp.title}",
        message=f"{current_user.full_name} submitted an application for '{opp.title}'.",
        link=f"/recruiter"
    )
    db.add(notif)
    db.commit()
    db.refresh(app_record)

    return {
        "id": app_record.id,
        "opportunity_id": app_record.opportunity_id,
        "applicant_id": app_record.applicant_id,
        "cover_note": app_record.cover_note,
        "status": app_record.status,
        "feedback": app_record.feedback,
        "created_at": app_record.created_at,
        "updated_at": app_record.updated_at,
        "opportunity": format_opportunity_out(opp, current_user, db),
        "applicant": format_user_dict(current_user)
    }

@router.get("/applications/my", response_model=List[ApplicationOut])
def get_my_applications(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    apps = db.query(Application).filter(Application.applicant_id == current_user.id).order_by(desc(Application.created_at)).all()
    results = []
    for a in apps:
        opp_dict = format_opportunity_out(a.opportunity, current_user, db) if a.opportunity else None
        results.append({
            "id": a.id,
            "opportunity_id": a.opportunity_id,
            "applicant_id": a.applicant_id,
            "cover_note": a.cover_note,
            "status": a.status,
            "feedback": a.feedback,
            "created_at": a.created_at,
            "updated_at": a.updated_at,
            "opportunity": opp_dict,
            "applicant": format_user_dict(current_user)
        })
    return results

@router.patch("/applications/{application_id}/withdraw")
def withdraw_application(
    application_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    app_record = db.query(Application).filter(Application.id == application_id).first()
    if not app_record:
        raise HTTPException(status_code=404, detail="Application record not found")
    if app_record.applicant_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to modify this application")

    app_record.status = "withdrawn"
    db.commit()
    return {"status": "withdrawn", "id": application_id}
