from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User
from ..auth import get_current_user

router = APIRouter(prefix="/api/subscriptions", tags=["Subscriptions & Pricing"])

@router.get("/current")
def get_current_subscription(current_user: User = Depends(get_current_user)):
    return {
        "user_id": current_user.id,
        "subscription_tier": current_user.subscription_tier or "free",
        "status": "active",
        "is_demo_mode": True,
        "features": {
            "advanced_filters": current_user.subscription_tier in ["pro", "institutional"],
            "explainable_match_insights": True,
            "opportunity_graph": True,
            "pipeline_analytics": current_user.subscription_tier in ["pro", "institutional"],
            "institutional_reporting": current_user.subscription_tier == "institutional"
        }
    }

@router.post("/switch-demo")
def switch_demo_tier(
    tier: str = Query(..., pattern="^(free|pro|institutional)$"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    current_user.subscription_tier = tier
    db.commit()
    return {
        "status": "success",
        "new_tier": current_user.subscription_tier,
        "message": f"Switched to {tier.upper()} demo subscription for evaluation."
    }
