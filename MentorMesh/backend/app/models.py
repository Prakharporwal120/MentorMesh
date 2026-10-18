from datetime import datetime, timezone
from sqlalchemy import (
    Column, Integer, String, Text, Boolean, DateTime, ForeignKey
)
from sqlalchemy.orm import relationship
from .database import Base

def utc_now():
    return datetime.now(timezone.utc)

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    role = Column(String(50), nullable=False, default="student")  # student, professional, founder, mentor, recruiter, college_admin, admin
    headline = Column(String(255), nullable=True)
    bio = Column(Text, nullable=True)
    avatar_url = Column(String(500), nullable=True)
    
    # Extended profile attributes
    location = Column(String(255), nullable=True)
    remote_preference = Column(String(50), default="flexible")  # remote, onsite, hybrid, flexible
    is_public = Column(Boolean, default=True)
    institution_name = Column(String(255), nullable=True)
    skills = Column(Text, nullable=True)  # comma-separated skills
    experience_years = Column(Integer, default=0)
    target_role = Column(String(255), nullable=True)
    target_industry = Column(String(100), nullable=True)
    career_goal = Column(String(255), nullable=True)
    github_url = Column(String(500), nullable=True)
    portfolio_url = Column(String(500), nullable=True)
    linkedin_url = Column(String(500), nullable=True)
    subscription_tier = Column(String(50), default="free")  # free, pro, institutional
    is_verified = Column(Boolean, default=False)
    trust_score = Column(Integer, default=85)
    verification_badge = Column(String(100), default="community_member")  # verified_student, verified_alumni, verified_recruiter, community_member
    
    created_at = Column(DateTime, default=utc_now)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)

    # Relationships
    alumni_profile = relationship("AlumniProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    student_profile = relationship("StudentProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    
    sent_requests = relationship(
        "MentorshipRequest",
        foreign_keys="[MentorshipRequest.student_id]",
        back_populates="student",
        cascade="all, delete-orphan"
    )
    received_requests = relationship(
        "MentorshipRequest",
        foreign_keys="[MentorshipRequest.alumni_id]",
        back_populates="alumni",
        cascade="all, delete-orphan"
    )

    created_opportunities = relationship("Opportunity", back_populates="creator", cascade="all, delete-orphan")
    applications = relationship("Application", back_populates="applicant", cascade="all, delete-orphan")
    saved_opportunities = relationship("SavedOpportunity", back_populates="user", cascade="all, delete-orphan")
    projects = relationship("Project", back_populates="user", cascade="all, delete-orphan")
    collaboration_projects = relationship("CollaborationProject", back_populates="creator", cascade="all, delete-orphan")
    join_requests = relationship("CollaborationJoinRequest", back_populates="applicant", cascade="all, delete-orphan")
    roadmaps = relationship("LearningRoadmap", back_populates="user", cascade="all, delete-orphan")
    startup_ideas = relationship("StartupIdea", back_populates="founder", cascade="all, delete-orphan")
    notifications = relationship("Notification", back_populates="user", cascade="all, delete-orphan")
    career_messages = relationship("CareerChatMessage", back_populates="user", cascade="all, delete-orphan")
    team_memberships = relationship("TeamMember", back_populates="user", cascade="all, delete-orphan")
    reports_submitted = relationship("TrustReport", back_populates="reporter", cascade="all, delete-orphan")


class AlumniProfile(Base):
    __tablename__ = "alumni_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    company = Column(String(255), index=True, nullable=False)
    current_role = Column(String(255), index=True, nullable=False)
    industry = Column(String(100), index=True, nullable=False)
    graduation_year = Column(Integer, index=True, nullable=False)
    degree = Column(String(255), nullable=True)
    location = Column(String(255), nullable=True)
    linkedin_url = Column(String(500), nullable=True)
    years_of_experience = Column(Integer, default=2)
    is_available_for_mentorship = Column(Boolean, default=True)
    mentoring_interests = Column(Text, nullable=True)
    skills = Column(Text, nullable=True)

    user = relationship("User", back_populates="alumni_profile")


class StudentProfile(Base):
    __tablename__ = "student_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    major = Column(String(255), nullable=True)
    graduation_year = Column(Integer, nullable=True)
    career_goal = Column(String(255), nullable=True)
    target_industry = Column(String(100), nullable=True)
    skills_to_learn = Column(Text, nullable=True)

    user = relationship("User", back_populates="student_profile")


class MentorshipRequest(Base):
    __tablename__ = "mentorship_requests"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    alumni_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    topic = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    status = Column(String(50), default="pending", index=True)  # pending, accepted, rejected, withdrawn
    response_note = Column(Text, nullable=True)
    meeting_link = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=utc_now)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)

    student = relationship("User", foreign_keys=[student_id], back_populates="sent_requests")
    alumni = relationship("User", foreign_keys=[alumni_id], back_populates="received_requests")


class Opportunity(Base):
    __tablename__ = "opportunities"

    id = Column(Integer, primary_key=True, index=True)
    creator_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    organization_name = Column(String(255), nullable=False, index=True)
    title = Column(String(255), nullable=False, index=True)
    opportunity_type = Column(String(100), nullable=False, index=True)  # internship, full_time, part_time, freelance, hackathon, startup_collab, research, volunteer
    description = Column(Text, nullable=False)
    required_skills = Column(Text, nullable=False)  # comma-separated skills
    preferred_experience = Column(String(100), nullable=True)  # 0-1 years, 1-3 years, etc.
    location = Column(String(255), nullable=True)
    work_mode = Column(String(50), default="remote", index=True)  # remote, hybrid, onsite
    compensation = Column(String(255), nullable=True)  # "₹25,000/mo", "$85k-$110k/yr", "Unpaid / Equity"
    deadline = Column(String(100), nullable=True)
    eligibility = Column(Text, nullable=True)
    status = Column(String(50), default="published", index=True)  # published, draft, closed
    is_featured = Column(Boolean, default=False, index=True)
    created_at = Column(DateTime, default=utc_now)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)

    creator = relationship("User", back_populates="created_opportunities")
    applications = relationship("Application", back_populates="opportunity", cascade="all, delete-orphan")
    saved_by = relationship("SavedOpportunity", back_populates="opportunity", cascade="all, delete-orphan")


class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    opportunity_id = Column(Integer, ForeignKey("opportunities.id", ondelete="CASCADE"), nullable=False, index=True)
    applicant_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    cover_note = Column(Text, nullable=True)
    status = Column(String(50), default="submitted", index=True)  # submitted, under_review, shortlisted, rejected, accepted, withdrawn
    feedback = Column(Text, nullable=True)
    created_at = Column(DateTime, default=utc_now)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)

    opportunity = relationship("Opportunity", back_populates="applications")
    applicant = relationship("User", back_populates="applications")


class SavedOpportunity(Base):
    __tablename__ = "saved_opportunities"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    opportunity_id = Column(Integer, ForeignKey("opportunities.id", ondelete="CASCADE"), nullable=False, index=True)
    created_at = Column(DateTime, default=utc_now)

    user = relationship("User", back_populates="saved_opportunities")
    opportunity = relationship("Opportunity", back_populates="saved_by")


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    skills_demonstrated = Column(Text, nullable=False)  # comma-separated skills
    role_contribution = Column(String(255), nullable=True)
    repo_url = Column(String(500), nullable=True)
    live_url = Column(String(500), nullable=True)
    completion_date = Column(String(100), nullable=True)
    verified = Column(Boolean, default=False)
    created_at = Column(DateTime, default=utc_now)

    user = relationship("User", back_populates="projects")


class CollaborationProject(Base):
    __tablename__ = "collaboration_projects"

    id = Column(Integer, primary_key=True, index=True)
    creator_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    problem_statement = Column(Text, nullable=False)
    proposed_solution = Column(Text, nullable=False)
    stage = Column(String(100), default="idea")  # idea, prototype, mvp, launched
    required_skills = Column(Text, nullable=False)  # comma-separated
    roles_needed = Column(String(255), nullable=False)  # e.g. "Frontend Dev, AI Engineer, Co-Founder"
    commitment_hours = Column(String(100), default="10-15 hrs/week")
    work_mode = Column(String(50), default="remote")
    status = Column(String(50), default="open")  # open, closed
    created_at = Column(DateTime, default=utc_now)

    creator = relationship("User", back_populates="collaboration_projects")
    join_requests = relationship("CollaborationJoinRequest", back_populates="project", cascade="all, delete-orphan")
    team_members = relationship("TeamMember", back_populates="project", cascade="all, delete-orphan")


class CollaborationJoinRequest(Base):
    __tablename__ = "collaboration_join_requests"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("collaboration_projects.id", ondelete="CASCADE"), nullable=False, index=True)
    applicant_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    proposed_role = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    status = Column(String(50), default="pending", index=True)  # pending, accepted, rejected, withdrawn
    created_at = Column(DateTime, default=utc_now)

    project = relationship("CollaborationProject", back_populates="join_requests")
    applicant = relationship("User", back_populates="join_requests")


class LearningRoadmap(Base):
    __tablename__ = "learning_roadmaps"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    target_role = Column(String(255), nullable=False)
    target_industry = Column(String(100), nullable=True)
    created_at = Column(DateTime, default=utc_now)

    user = relationship("User", back_populates="roadmaps")
    items = relationship("RoadmapItem", back_populates="roadmap", cascade="all, delete-orphan")


class RoadmapItem(Base):
    __tablename__ = "roadmap_items"

    id = Column(Integer, primary_key=True, index=True)
    roadmap_id = Column(Integer, ForeignKey("learning_roadmaps.id", ondelete="CASCADE"), nullable=False, index=True)
    skill_name = Column(String(255), nullable=False)
    priority = Column(String(50), default="high")  # high, medium, low
    learning_objective = Column(Text, nullable=False)
    practice_activity = Column(Text, nullable=False)
    estimated_hours = Column(Integer, default=10)
    is_completed = Column(Boolean, default=False)
    resource_url = Column(String(500), nullable=True)
    project_idea = Column(Text, nullable=True)

    roadmap = relationship("LearningRoadmap", back_populates="items")


class StartupIdea(Base):
    __tablename__ = "startup_ideas"

    id = Column(Integer, primary_key=True, index=True)
    founder_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    target_audience = Column(String(255), nullable=False)
    problem_statement = Column(Text, nullable=False)
    proposed_solution = Column(Text, nullable=False)
    geography = Column(String(255), default="Global")
    industry = Column(String(100), default="Technology")
    stage = Column(String(100), default="Idea Validation")
    budget = Column(String(100), nullable=True)
    available_skills = Column(Text, nullable=True)
    analysis_json = Column(Text, nullable=True)  # Detailed 14-section validation framework
    created_at = Column(DateTime, default=utc_now)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)

    founder = relationship("User", back_populates="startup_ideas")


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    link = Column(String(500), nullable=True)
    is_read = Column(Boolean, default=False, index=True)
    created_at = Column(DateTime, default=utc_now)

    user = relationship("User", back_populates="notifications")


class AuditEvent(Base):
    __tablename__ = "audit_events"

    id = Column(Integer, primary_key=True, index=True)
    actor_id = Column(Integer, nullable=True)
    action = Column(String(100), nullable=False)
    resource_type = Column(String(100), nullable=False)
    resource_id = Column(String(100), nullable=True)
    details = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=utc_now)


class CareerChatMessage(Base):
    __tablename__ = "career_chat_messages"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    session_id = Column(String(100), default="default", index=True)
    role = Column(String(50), nullable=False)  # user, assistant
    content = Column(Text, nullable=False)
    created_at = Column(DateTime, default=utc_now)

    user = relationship("User", back_populates="career_messages")


class TeamMember(Base):
    __tablename__ = "team_members"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("collaboration_projects.id", ondelete="CASCADE"), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    role_title = Column(String(255), nullable=False)
    joined_at = Column(DateTime, default=utc_now)

    project = relationship("CollaborationProject", back_populates="team_members")
    user = relationship("User", back_populates="team_memberships")


class TrustReport(Base):
    __tablename__ = "trust_reports"

    id = Column(Integer, primary_key=True, index=True)
    reporter_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    target_type = Column(String(50), nullable=False)  # opportunity, user, project, message
    target_id = Column(String(100), nullable=False)
    target_name = Column(String(255), nullable=True)
    reason = Column(String(100), nullable=False)  # spam, scam_fee, inappropriate, impersonation, harassment
    details = Column(Text, nullable=True)
    status = Column(String(50), default="pending", index=True)  # pending, reviewed, action_taken, dismissed
    admin_notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=utc_now)

    reporter = relationship("User", back_populates="reports_submitted")

class MentorOffering(Base):
    __tablename__ = "mentor_offerings"

    id = Column(Integer, primary_key=True, index=True)
    mentor_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False, index=True
    )
    title = Column(String(160), nullable=False)
    description = Column(Text, nullable=True)
    duration_minutes = Column(Integer, nullable=False, default=45)
    price_paise = Column(Integer, nullable=False)
    is_active = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime, default=utc_now)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)

    mentor = relationship("User", foreign_keys=[mentor_id])


class PaidBooking(Base):
    __tablename__ = "paid_bookings"

    id = Column(Integer, primary_key=True, index=True)
    mentee_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False, index=True
    )
    mentor_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False, index=True
    )
    offering_id = Column(
        Integer, ForeignKey("mentor_offerings.id", ondelete="RESTRICT"),
        nullable=False, index=True
    )
    amount_paise = Column(Integer, nullable=False)
    commission_bps = Column(Integer, nullable=False, default=2000)
    commission_paise = Column(Integer, nullable=False)
    mentor_share_paise = Column(Integer, nullable=False)
    booking_status = Column(
        String(30), nullable=False, default="pending_payment"
    )
    payment_status = Column(String(30), nullable=False, default="unpaid")
    payout_status = Column(String(30), nullable=False, default="not_ready")
    payment_mode = Column(String(30), nullable=False, default="demo")
    created_at = Column(DateTime, default=utc_now)
    updated_at = Column(DateTime, default=utc_now, onupdate=utc_now)

    mentee = relationship("User", foreign_keys=[mentee_id])
    mentor = relationship("User", foreign_keys=[mentor_id])
    offering = relationship("MentorOffering", foreign_keys=[offering_id])