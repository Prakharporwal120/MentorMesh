import re
from typing import Dict, Any, List
from sqlalchemy.orm import Session
from ..models import User, TrustReport, AuditEvent, Opportunity

# Prohibited scam / upfront payment patterns
SUSPICIOUS_PATTERNS = [
    (r'(?i)(registration|application|processing)\s+(fee|charge|deposit)', "Requests upfront registration or application fee"),
    (r'(?i)(pay|send)\s+(\$|₹|rs\.?|inr|usd)\s*\d+', "Solicits direct monetary payment from applicants"),
    (r'(?i)(bank\s+account|debit\s+card|credit\s+card|cvv|otp)', "Requests sensitive payment or financial details"),
    (r'(?i)(telegram\s+only|whatsapp\s+only|dm\s+for\s+crypto)', "Directs applicants to unverified external channels"),
    (r'(?i)(guaranteed\s+job|100%\s+placement\s+guarantee\s+pay)', "Unrealistic paid placement guarantee claim")
]

def scan_text_safety(text: str) -> Dict[str, Any]:
    """
    Automated Trust & Safety text content scanner.
    Flags suspicious financial solicitations, scam language, or phishing patterns.
    """
    if not text:
        return {"is_safe": True, "flagged_reasons": [], "safety_score": 100}

    flagged_reasons = []
    for pattern, reason in SUSPICIOUS_PATTERNS:
        if re.search(pattern, text):
            flagged_reasons.append(reason)

    if flagged_reasons:
        safety_score = max(20, 100 - (len(flagged_reasons) * 35))
        is_safe = False
    else:
        safety_score = 100
        is_safe = True

    return {
        "is_safe": is_safe,
        "flagged_reasons": flagged_reasons,
        "safety_score": safety_score
    }


def compute_user_trust_score(user: User, db: Session) -> Dict[str, Any]:
    """
    Calculates dynamic user Trust Score (0-100) and badges based on verification signals.
    """
    score = 70  # Baseline trust

    # Profile completeness signal (+10)
    if user.headline and user.bio and user.skills and user.location:
        score += 10

    # Institutional affiliation / official domain signal (+10)
    if user.institution_name or (user.email and (user.email.endswith('.edu') or user.email.endswith('.ac.in'))):
        score += 10

    # Practical portfolio evidence signal (+5)
    if user.projects and len(user.projects) > 0:
        score += 5

    # Verification status (+5)
    if user.is_verified:
        score += 5

    # Penalties for reported abuse (-25 per verified infraction)
    reports = db.query(TrustReport).filter(
        TrustReport.target_type == "user",
        TrustReport.target_id == str(user.id),
        TrustReport.status == "action_taken"
    ).count()
    score -= (reports * 25)

    final_score = max(20, min(100, score))

    # Determine badge title
    if user.role in ["mentor", "alumni"]:
        badge = "Verified Alumni Mentor" if final_score >= 85 else "Alumni Mentor"
    elif user.role in ["recruiter", "founder"]:
        badge = "Verified Hiring Partner" if final_score >= 85 else "Startup Recruiter"
    elif user.role == "college_admin":
        badge = "Verified Institutional Officer"
    else:
        badge = "Verified Student" if final_score >= 85 else "Community Member"

    return {
        "user_id": user.id,
        "trust_score": final_score,
        "verification_badge": badge,
        "is_verified": final_score >= 85 or user.is_verified,
        "signals": {
            "profile_complete": bool(user.headline and user.bio),
            "institutional_email": bool(user.institution_name),
            "portfolio_verified": len(user.projects) > 0 if user.projects else False,
            "incident_free": reports == 0
        }
    }


def record_audit_action(db: Session, actor_id: int, action: str, resource_type: str, resource_id: str, details: str):
    """Logs security and moderation events to audit_events table."""
    audit = AuditEvent(
        actor_id=actor_id,
        action=action,
        resource_type=resource_type,
        resource_id=str(resource_id),
        details=details
    )
    db.add(audit)
    db.commit()
