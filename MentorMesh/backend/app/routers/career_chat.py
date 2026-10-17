from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import User, CareerChatMessage
from ..schemas import CareerChatMessageIn, CareerChatMessageOut, CareerChatHistoryOut
from ..auth import get_current_user
from ..services.career_advisor import generate_career_advice

router = APIRouter(prefix="/api/career-chat", tags=["AI Career Chat"])

@router.post("/message", response_model=CareerChatMessageOut)
def send_career_message(
    payload: CareerChatMessageIn,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Send a message to the AI Career Advisor.
    Generates tailored, profile-grounded guidance and persists conversation history.
    """
    session_id = payload.session_id or "default"

    # 1. Save user message
    user_msg = CareerChatMessage(
        user_id=current_user.id,
        session_id=session_id,
        role="user",
        content=payload.message.strip()
    )
    db.add(user_msg)
    db.commit()

    # 2. Fetch recent history for context
    past_messages = (
        db.query(CareerChatMessage)
        .filter(CareerChatMessage.user_id == current_user.id, CareerChatMessage.session_id == session_id)
        .order_by(CareerChatMessage.created_at.asc())
        .limit(10)
        .all()
    )
    history_tuples = [{"role": m.role, "content": m.content} for m in past_messages]

    # 3. Generate context-aware AI advice
    advice_text = generate_career_advice(
        user=current_user,
        user_prompt=payload.message.strip(),
        recent_history=history_tuples
    )

    # 4. Save assistant response
    assistant_msg = CareerChatMessage(
        user_id=current_user.id,
        session_id=session_id,
        role="assistant",
        content=advice_text
    )
    db.add(assistant_msg)
    db.commit()
    db.refresh(assistant_msg)

    return assistant_msg


@router.get("/history", response_model=CareerChatHistoryOut)
def get_chat_history(
    session_id: Optional[str] = "default",
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve the conversation history for a given career chat session."""
    messages = (
        db.query(CareerChatMessage)
        .filter(CareerChatMessage.user_id == current_user.id, CareerChatMessage.session_id == session_id)
        .order_by(CareerChatMessage.created_at.asc())
        .all()
    )
    return {
        "session_id": session_id,
        "messages": messages
    }


@router.delete("/clear")
def clear_chat_history(
    session_id: Optional[str] = "default",
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Clear chat history for a session."""
    db.query(CareerChatMessage).filter(
        CareerChatMessage.user_id == current_user.id,
        CareerChatMessage.session_id == session_id
    ).delete()
    db.commit()
    return {"message": "Chat history cleared successfully", "session_id": session_id}
