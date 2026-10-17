from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, TrustReport, Opportunity
from ..schemas import (
    TrustReportCreate, TrustReportOut, TrustReportUpdate,
    ContentScanIn, ContentScanOut
)
from ..auth import get_current_user
from ..services.trust_safety_service import (
    scan_text_safety, compute_user_trust_score, record_audit_action
)

router = APIRouter(prefix="/api/trust-safety", tags=["Trust & Safety"])

@router.post("/report", response_model=TrustReportOut, status_code=status.HTTP_201_CREATED)
def submit_trust_report(
    payload: TrustReportCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Submit a Trust & Safety report for an opportunity, user, project, or message.
    Protects community members from scams, fee requests, or abuse.
    """
    report = TrustReport(
        reporter_id=current_user.id,
        target_type=payload.target_type,
        target_id=payload.target_id,
        target_name=payload.target_name or f"{payload.target_type} #{payload.target_id}",
        reason=payload.reason,
        details=payload.details,
        status="pending"
    )
    db.add(report)
    db.commit()
    db.refresh(report)

    # Log audit event
    record_audit_action(
        db,
        actor_id=current_user.id,
        action="REPORT_SUBMITTED",
        resource_type=payload.target_type,
        resource_id=payload.target_id,
        details=f"Reason: {payload.reason} | Note: {payload.details or 'None'}"
    )

    report_dict = {
        "id": report.id,
        "reporter_id": report.reporter_id,
        "reporter_name": current_user.full_name,
        "target_type": report.target_type,
        "target_id": report.target_id,
        "target_name": report.target_name,
        "reason": report.reason,
        "details": report.details,
        "status": report.status,
        "admin_notes": report.admin_notes,
        "created_at": report.created_at
    }
    return report_dict


@router.get("/reports", response_model=List[TrustReportOut])
def list_reports(
    status_filter: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Admin queue to review flagged content and reported incidents."""
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only platform administrators can review trust reports.")

    query = db.query(TrustReport).order_by(TrustReport.created_at.desc())
    if status_filter:
        query = query.filter(TrustReport.status == status_filter)

    reports = query.limit(50).all()
    results = []
    for r in reports:
        reporter = db.query(User).filter(User.id == r.reporter_id).first()
        results.append({
            "id": r.id,
            "reporter_id": r.reporter_id,
            "reporter_name": reporter.full_name if reporter else "Anonymous User",
            "target_type": r.target_type,
            "target_id": r.target_id,
            "target_name": r.target_name,
            "reason": r.reason,
            "details": r.details,
            "status": r.status,
            "admin_notes": r.admin_notes,
            "created_at": r.created_at
        })
    return results


@router.patch("/reports/{report_id}", response_model=TrustReportOut)
def resolve_report(
    report_id: int,
    payload: TrustReportUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Admin action to resolve a report (e.g. delist opportunity, dismiss, or record infraction)."""
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only platform administrators can take moderation action.")

    report = db.query(TrustReport).filter(TrustReport.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found.")

    report.status = payload.status
    if payload.admin_notes:
        report.admin_notes = payload.admin_notes

    # If action_taken on an opportunity, automatically delist the opportunity
    if payload.status == "action_taken" and report.target_type == "opportunity":
        try:
            opp_id = int(report.target_id)
            opp = db.query(Opportunity).filter(Opportunity.id == opp_id).first()
            if opp:
                opp.status = "closed"
        except (ValueError, TypeError):
            pass

    db.commit()
    db.refresh(report)

    record_audit_action(
        db,
        actor_id=current_user.id,
        action="REPORT_RESOLVED",
        resource_type="trust_report",
        resource_id=str(report.id),
        details=f"Resolution: {payload.status} | Notes: {payload.admin_notes or 'None'}"
    )

    reporter = db.query(User).filter(User.id == report.reporter_id).first()
    return {
        "id": report.id,
        "reporter_id": report.reporter_id,
        "reporter_name": reporter.full_name if reporter else "Anonymous User",
        "target_type": report.target_type,
        "target_id": report.target_id,
        "target_name": report.target_name,
        "reason": report.reason,
        "details": report.details,
        "status": report.status,
        "admin_notes": report.admin_notes,
        "created_at": report.created_at
    }


@router.get("/user/{user_id}/badge")
def get_user_trust_profile(
    user_id: int,
    db: Session = Depends(get_db)
):
    """Retrieves public verification badges and Trust Score for a user."""
    target_user = db.query(User).filter(User.id == user_id).first()
    if not target_user:
        raise HTTPException(status_code=404, detail="User not found.")

    return compute_user_trust_score(target_user, db)


@router.post("/scan-content", response_model=ContentScanOut)
def scan_content(
    payload: ContentScanIn,
    current_user: User = Depends(get_current_user)
):
    """Scans text for scam solicitations, upfront fee requests, or phishing signals."""
    return scan_text_safety(payload.text)
