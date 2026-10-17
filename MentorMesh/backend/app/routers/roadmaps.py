from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from ..database import get_db
from ..models import User, LearningRoadmap, RoadmapItem, Opportunity
from ..schemas import RoadmapOut, RoadmapItemOut, SkillGapAnalyzeRequest
from ..auth import get_current_user
from ..services.matching_engine import analyze_skill_gap

router = APIRouter(prefix="/api/roadmaps", tags=["Learning Roadmaps"])

@router.get("", response_model=List[RoadmapOut])
def get_user_roadmaps(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    roadmaps = db.query(LearningRoadmap).filter(LearningRoadmap.user_id == current_user.id).order_by(desc(LearningRoadmap.created_at)).all()
    results = []
    for r in roadmaps:
        items = db.query(RoadmapItem).filter(RoadmapItem.roadmap_id == r.id).order_by(RoadmapItem.id).all()
        results.append({
            "id": r.id,
            "user_id": r.user_id,
            "target_role": r.target_role,
            "target_industry": r.target_industry,
            "created_at": r.created_at,
            "items": items
        })
    return results

@router.post("/generate", response_model=RoadmapOut, status_code=status.HTTP_201_CREATED)
def generate_roadmap(
    payload: SkillGapAnalyzeRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    opportunity = None
    if payload.opportunity_id:
        opportunity = db.query(Opportunity).filter(Opportunity.id == payload.opportunity_id).first()

    target_role = payload.target_role or (opportunity.title if opportunity else current_user.target_role or "Full-Stack Software Engineer")
    analysis = analyze_skill_gap(
        user=current_user,
        target_role=target_role,
        target_skills_str=payload.target_skills,
        opportunity=opportunity
    )

    roadmap = LearningRoadmap(
        user_id=current_user.id,
        target_role=target_role,
        target_industry=current_user.target_industry or "Technology"
    )
    db.add(roadmap)
    db.flush()

    for item in analysis["skills"]:
        practice = f"Build a practical mini-module utilizing {item['skill']}. Document repository with step-by-step setup and write integration tests."
        resource = f"https://developer.mozilla.org/en-US/search?q={item['skill']}" if item['skill'].lower() in ["javascript", "html", "css", "web"] else f"https://github.com/search?q={item['skill']}+tutorial"
        project_idea = f"Implement an end-to-end component demonstrating mastery of {item['skill']} in your portfolio."

        rm_item = RoadmapItem(
            roadmap_id=roadmap.id,
            skill_name=item["skill"],
            priority=item["priority"],
            learning_objective=f"Master fundamental and production-grade usage of {item['skill']}.",
            practice_activity=practice,
            estimated_hours=item["estimated_hours"] or 8,
            is_completed=(item["status"] == "matched"),
            resource_url=resource,
            project_idea=project_idea
        )
        db.add(rm_item)

    db.commit()
    db.refresh(roadmap)

    items = db.query(RoadmapItem).filter(RoadmapItem.roadmap_id == roadmap.id).all()
    return {
        "id": roadmap.id,
        "user_id": roadmap.user_id,
        "target_role": roadmap.target_role,
        "target_industry": roadmap.target_industry,
        "created_at": roadmap.created_at,
        "items": items
    }

@router.patch("/items/{item_id}/toggle")
def toggle_roadmap_item(
    item_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    item = db.query(RoadmapItem).filter(RoadmapItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Roadmap item not found")

    if item.roadmap.user_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to edit this roadmap item")

    item.is_completed = not item.is_completed
    db.commit()
    return {"id": item.id, "is_completed": item.is_completed}

@router.delete("/{roadmap_id}")
def delete_roadmap(
    roadmap_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    roadmap = db.query(LearningRoadmap).filter(LearningRoadmap.id == roadmap_id).first()
    if not roadmap:
        raise HTTPException(status_code=404, detail="Roadmap not found")
    if roadmap.user_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to delete this roadmap")

    db.delete(roadmap)
    db.commit()
    return {"status": "deleted", "id": roadmap_id}
