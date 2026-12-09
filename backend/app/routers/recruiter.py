from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from ..database import get_db
from ..models import User, Opportunity, Application, Project, Notification
from ..schemas import OpportunityOut, ApplicationOut, ApplicationStatusUpdate, RecruiterAnalyticsOut
from ..auth import get_current_user
from ..helpers import format_user_dict
from ..services.matching_engine import score_opportunity
from .opportunities import format_opportunity_out

router = APIRouter(prefix="/api/recruiter", tags=["Recruiter & Startup Dashboard"])

@router.get("/opportunities", response_model=List[OpportunityOut])
def get_recruiter_opportunities(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(Opportunity)
    if current_user.role != "admin":
        query = query.filter(Opportunity.creator_id == current_user.id)
    opps = query.order_by(desc(Opportunity.created_at)).all()
    return [format_opportunity_out(opp, current_user, db) for opp in opps]

@router.get("/applicants", response_model=List[ApplicationOut])
def get_recruiter_applicants(
    opportunity_id: Optional[int] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(Application).join(Opportunity)
    if current_user.role != "admin":
        query = query.filter(Opportunity.creator_id == current_user.id)
    if opportunity_id:
        query = query.filter(Application.opportunity_id == opportunity_id)

    applications = query.order_by(desc(Application.created_at)).all()
    results = []
    for a in applications:
        applicant = a.applicant
        user_projects = db.query(Project).filter(Project.user_id == applicant.id).all() if applicant else []
        score_res = score_opportunity(applicant, a.opportunity, user_projects) if (applicant and a.opportunity) else {"match_score": 50}

        results.append({
            "id": a.id,
            "opportunity_id": a.opportunity_id,
            "applicant_id": a.applicant_id,
            "cover_note": a.cover_note,
            "status": a.status,
            "feedback": a.feedback,
            "created_at": a.created_at,
            "updated_at": a.updated_at,
            "opportunity": format_opportunity_out(a.opportunity, current_user, db),
            "applicant": format_user_dict(applicant),
            "match_score": score_res["match_score"]
        })
    return results

@router.patch("/applications/{application_id}/status")
def update_application_status(
    application_id: int,
    payload: ApplicationStatusUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    app_record = db.query(Application).filter(Application.id == application_id).first()
    if not app_record:
        raise HTTPException(status_code=404, detail="Application not found")

    if app_record.opportunity.creator_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to update this application")

    app_record.status = payload.status
    if payload.feedback:
        app_record.feedback = payload.feedback

    notif = Notification(
        user_id=app_record.applicant_id,
        title=f"Application Update: {app_record.opportunity.title}",
        message=f"Your application status has been updated to '{payload.status}'.",
        link="/applications"
    )
    db.add(notif)
    db.commit()
    db.refresh(app_record)
    return {"id": app_record.id, "status": app_record.status}

@router.get("/analytics", response_model=RecruiterAnalyticsOut)
def get_recruiter_analytics(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    opp_query = db.query(Opportunity)
    if current_user.role != "admin":
        opp_query = opp_query.filter(Opportunity.creator_id == current_user.id)
    opps = opp_query.all()
    opp_ids = [o.id for o in opps]

    total_listings = len(opps)
    active_listings = sum(1 for o in opps if o.status == "published")

    apps = db.query(Application).filter(Application.opportunity_id.in_(opp_ids)).all() if opp_ids else []
    total_applicants = len(apps)
    shortlisted_count = sum(1 for a in apps if a.status == "shortlisted")
    hired_count = sum(1 for a in apps if a.status == "accepted")

    return {
        "total_listings": total_listings,
        "active_listings": active_listings,
        "total_applicants": total_applicants,
        "shortlisted_count": shortlisted_count,
        "hired_count": hired_count,
        "avg_match_score": 78 if total_applicants > 0 else 0
    }
