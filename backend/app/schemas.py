from datetime import datetime
from typing import List, Optional, Any, Dict
from pydantic import BaseModel, ConfigDict, EmailStr, Field

# --- Auth Schemas ---

class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6, description="Password must be at least 6 characters")
    full_name: str = Field(..., min_length=2, max_length=100)
    role: str = Field(default="student", pattern="^(student|professional|founder|mentor|alumni|recruiter|college_admin|admin)$")
    headline: Optional[str] = None
    bio: Optional[str] = None
    location: Optional[str] = None
    remote_preference: Optional[str] = "flexible"
    institution_name: Optional[str] = None
    skills: Optional[str] = None
    experience_years: Optional[int] = 0
    target_role: Optional[str] = None
    target_industry: Optional[str] = None
    career_goal: Optional[str] = None

    # Student specific fields
    major: Optional[str] = None
    student_grad_year: Optional[int] = None
    skills_to_learn: Optional[str] = None

    # Alumni/Mentor specific fields
    company: Optional[str] = None
    current_role: Optional[str] = None
    industry: Optional[str] = None
    alumni_grad_year: Optional[int] = None
    degree: Optional[str] = None
    linkedin_url: Optional[str] = None
    years_of_experience: Optional[int] = 1
    mentoring_interests: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class AlumniProfileOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    full_name: str
    email: str
    headline: Optional[str] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None
    company: str
    current_role: str
    industry: str
    graduation_year: int
    degree: Optional[str] = None
    location: Optional[str] = None
    linkedin_url: Optional[str] = None
    years_of_experience: int
    is_available_for_mentorship: bool
    mentoring_interests: List[str] = []
    skills: List[str] = []


class StudentProfileOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    full_name: str
    email: str
    headline: Optional[str] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None
    major: Optional[str] = None
    graduation_year: Optional[int] = None
    career_goal: Optional[str] = None
    target_industry: Optional[str] = None
    skills_to_learn: List[str] = []


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: str
    full_name: str
    role: str
    headline: Optional[str] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None
    location: Optional[str] = None
    remote_preference: Optional[str] = "flexible"
    is_public: Optional[bool] = True
    institution_name: Optional[str] = None
    skills: Optional[str] = None
    experience_years: Optional[int] = 0
    target_role: Optional[str] = None
    target_industry: Optional[str] = None
    career_goal: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    subscription_tier: Optional[str] = "free"
    is_verified: Optional[bool] = False
    trust_score: Optional[int] = 85
    verification_badge: Optional[str] = "community_member"
    created_at: datetime
    alumni_profile: Optional[AlumniProfileOut] = None
    student_profile: Optional[StudentProfileOut] = None


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# --- Profile Update Schema ---

class ProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    headline: Optional[str] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None
    location: Optional[str] = None
    remote_preference: Optional[str] = None
    is_public: Optional[bool] = None
    institution_name: Optional[str] = None
    skills: Optional[str] = None
    experience_years: Optional[int] = None
    target_role: Optional[str] = None
    target_industry: Optional[str] = None
    career_goal: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    linkedin_url: Optional[str] = None

    # Alumni fields
    company: Optional[str] = None
    current_role: Optional[str] = None
    industry: Optional[str] = None
    graduation_year: Optional[int] = None
    degree: Optional[str] = None
    years_of_experience: Optional[int] = None
    is_available_for_mentorship: Optional[bool] = None
    mentoring_interests: Optional[str] = None

    # Student fields
    major: Optional[str] = None
    skills_to_learn: Optional[str] = None


# --- Mentorship Request Schemas ---

class MentorshipRequestCreate(BaseModel):
    alumni_id: int
    topic: str = Field(..., min_length=2, max_length=100)
    message: str = Field(..., min_length=10, max_length=2000)


class MentorshipRequestStatusUpdate(BaseModel):
    status: str = Field(..., pattern="^(accepted|rejected|withdrawn)$")
    response_note: Optional[str] = Field(None, max_length=1000)
    meeting_link: Optional[str] = Field(None, max_length=500)


class MentorshipRequestOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    student_id: int
    alumni_id: int
    topic: str
    message: str
    status: str
    response_note: Optional[str] = None
    meeting_link: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    student: UserOut
    alumni: UserOut


# --- Recommendation Schemas ---

class RecommendationOut(BaseModel):
    alumni: AlumniProfileOut
    match_score: int  # 0 to 100
    reasons: List[str]
    matching_skills: List[str]
    industry_match: bool
    career_goal_match: bool


# --- Message Generator Schemas ---

class MessageGenerateRequest(BaseModel):
    alumni_id: int
    career_goal: Optional[str] = None
    reason: Optional[str] = None
    tone: str = Field(default="professional", pattern="^(professional|enthusiastic|casual|concise)$")


class MessageGenerateResponse(BaseModel):
    alumni_id: int
    alumni_name: str
    alumni_company: str
    subject: str
    body: str
    tone: str


# --- Opportunity Schemas ---

class OpportunityCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=255)
    organization_name: str = Field(..., min_length=2, max_length=255)
    opportunity_type: str = Field(..., pattern="^(internship|full_time|part_time|freelance|hackathon|startup_collab|research|volunteer)$")
    description: str = Field(..., min_length=20)
    required_skills: str = Field(..., min_length=2)  # comma-separated
    preferred_experience: Optional[str] = "0-2 years"
    location: Optional[str] = "Remote"
    work_mode: str = Field(default="remote", pattern="^(remote|hybrid|onsite)$")
    compensation: Optional[str] = "Competitive"
    deadline: Optional[str] = "Open until filled"
    eligibility: Optional[str] = None
    status: str = Field(default="published", pattern="^(published|draft|closed)$")
    is_featured: bool = False


class OpportunityUpdate(BaseModel):
    title: Optional[str] = None
    organization_name: Optional[str] = None
    opportunity_type: Optional[str] = None
    description: Optional[str] = None
    required_skills: Optional[str] = None
    preferred_experience: Optional[str] = None
    location: Optional[str] = None
    work_mode: Optional[str] = None
    compensation: Optional[str] = None
    deadline: Optional[str] = None
    eligibility: Optional[str] = None
    status: Optional[str] = None
    is_featured: Optional[bool] = None


class OpportunityOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    creator_id: int
    organization_name: str
    title: str
    opportunity_type: str
    description: str
    required_skills: str
    preferred_experience: Optional[str] = None
    location: Optional[str] = None
    work_mode: str
    compensation: Optional[str] = None
    deadline: Optional[str] = None
    eligibility: Optional[str] = None
    status: str
    is_featured: bool
    created_at: datetime
    updated_at: datetime
    is_saved: Optional[bool] = False
    has_applied: Optional[bool] = False


# --- Application Schemas ---

class ApplicationCreate(BaseModel):
    opportunity_id: int
    cover_note: Optional[str] = None


class ApplicationStatusUpdate(BaseModel):
    status: str = Field(..., pattern="^(submitted|under_review|shortlisted|rejected|accepted|withdrawn)$")
    feedback: Optional[str] = None


class ApplicationOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    opportunity_id: int
    applicant_id: int
    cover_note: Optional[str] = None
    status: str
    feedback: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    opportunity: Optional[OpportunityOut] = None
    applicant: Optional[UserOut] = None
    match_score: Optional[int] = None


# --- Project / Portfolio Schemas ---

class ProjectCreate(BaseModel):
    title: str = Field(..., min_length=2, max_length=255)
    description: str = Field(..., min_length=10)
    skills_demonstrated: str = Field(..., min_length=2)
    role_contribution: Optional[str] = None
    repo_url: Optional[str] = None
    live_url: Optional[str] = None
    completion_date: Optional[str] = None


class ProjectOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    title: str
    description: str
    skills_demonstrated: str
    role_contribution: Optional[str] = None
    repo_url: Optional[str] = None
    live_url: Optional[str] = None
    completion_date: Optional[str] = None
    verified: bool
    created_at: datetime


# --- Collaboration Project / Teammate Schemas ---

class CollaborationProjectCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=255)
    problem_statement: str = Field(..., min_length=10)
    proposed_solution: str = Field(..., min_length=10)
    stage: str = Field(default="idea", pattern="^(idea|prototype|mvp|launched)$")
    required_skills: str = Field(..., min_length=2)
    roles_needed: str = Field(..., min_length=2)
    commitment_hours: Optional[str] = "10-15 hrs/week"
    work_mode: Optional[str] = "remote"


class CollaborationJoinRequestCreate(BaseModel):
    proposed_role: str = Field(..., min_length=2, max_length=255)
    message: str = Field(..., min_length=10, max_length=2000)


class CollaborationJoinRequestOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    project_id: int
    applicant_id: int
    proposed_role: str
    message: str
    status: str
    created_at: datetime
    applicant: Optional[UserOut] = None


class CollaborationProjectOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    creator_id: int
    title: str
    problem_statement: str
    proposed_solution: str
    stage: str
    required_skills: str
    roles_needed: str
    commitment_hours: str
    work_mode: str
    status: str
    created_at: datetime
    creator: Optional[UserOut] = None
    join_requests_count: Optional[int] = 0


# --- Opportunity Graph AI & Matching Schemas ---

class OpportunityMatchOut(BaseModel):
    opportunity: OpportunityOut
    match_score: int  # 0 to 100
    matched_skills: List[str]
    missing_skills: List[str]
    breakdown: Dict[str, int]
    reasons: List[str]


class GraphNode(BaseModel):
    id: str
    label: str
    type: str  # user, skill, opportunity, mentor, team, startup
    subtext: Optional[str] = None
    category: Optional[str] = None


class GraphEdge(BaseModel):
    id: str
    source: str
    target: str
    relationship: str  # has_skill, requires_skill, interested_in, offers_mentorship, founded, open_role


class GraphDataOut(BaseModel):
    nodes: List[GraphNode]
    edges: List[GraphEdge]


# --- Skill Gap & Roadmap Schemas ---

class SkillGapAnalyzeRequest(BaseModel):
    opportunity_id: Optional[int] = None
    target_role: Optional[str] = None
    target_skills: Optional[str] = None


class SkillGapItem(BaseModel):
    skill: str
    status: str  # matched, partial, missing
    priority: str  # critical, recommended, optional
    estimated_hours: int
    description: str


class SkillGapAnalyzeResponse(BaseModel):
    target_role: str
    match_percentage: int
    total_required: int
    matched_count: int
    missing_count: int
    skills: List[SkillGapItem]
    recommendation: str


class RoadmapItemOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    roadmap_id: int
    skill_name: str
    priority: str
    learning_objective: str
    practice_activity: str
    estimated_hours: int
    is_completed: bool
    resource_url: Optional[str] = None
    project_idea: Optional[str] = None


class RoadmapOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    target_role: str
    target_industry: Optional[str] = None
    created_at: datetime
    items: List[RoadmapItemOut] = []


# --- Startup Validation Lab Schemas ---

class StartupIdeaCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=255)
    target_audience: str = Field(..., min_length=3, max_length=255)
    problem_statement: str = Field(..., min_length=15)
    proposed_solution: str = Field(..., min_length=15)
    geography: Optional[str] = "Global"
    industry: Optional[str] = "Technology & SaaS"
    stage: Optional[str] = "Idea Validation"
    budget: Optional[str] = "Bootstrapped (< ₹1 Lakh / $1,000)"
    available_skills: Optional[str] = "Product Architecture, Frontend Dev"


class StartupIdeaOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    founder_id: int
    title: str
    target_audience: str
    problem_statement: str
    proposed_solution: str
    geography: str
    industry: str
    stage: str
    budget: Optional[str] = None
    available_skills: Optional[str] = None
    analysis_json: Optional[str] = None
    created_at: datetime
    updated_at: datetime


# --- Notification Schemas ---

class NotificationOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    title: str
    message: str
    link: Optional[str] = None
    is_read: bool
    created_at: datetime


# --- Recruiter, College & Admin Analytics Schemas ---

class RecruiterAnalyticsOut(BaseModel):
    total_listings: int
    active_listings: int
    total_applicants: int
    shortlisted_count: int
    hired_count: int
    avg_match_score: int


class CollegeAnalyticsOut(BaseModel):
    total_students: int
    skills_tracked: int
    portfolios_completed: int
    active_applications: int
    avg_readiness_score: int
    top_demanded_skills: List[Dict[str, Any]]
    industry_distribution: List[Dict[str, Any]]


class AdminStatsOut(BaseModel):
    total_users: int
    total_opportunities: int
    total_applications: int
    total_mentorship_requests: int
    total_collaboration_projects: int
    total_startup_ideas: int


# --- AI Career Chat Schemas ---

class CareerChatMessageIn(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)
    session_id: Optional[str] = "default"


class CareerChatMessageOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    role: str
    content: str
    created_at: datetime


class CareerChatHistoryOut(BaseModel):
    session_id: str
    messages: List[CareerChatMessageOut]


# --- Team Skill Map Schemas ---

class TeamDomainScore(BaseModel):
    domain: str
    score: int  # 0 to 100
    matched_skills: List[str]
    missing_skills: List[str]
    coverage_level: str  # Strong, Moderate, Gap


class TeamMemberOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    full_name: str
    role_title: str
    skills: List[str]
    avatar_url: Optional[str] = None


class TeamSkillMapOut(BaseModel):
    project_id: int
    title: str
    domain_scores: List[TeamDomainScore]
    members: List[TeamMemberOut]
    overall_readiness: int
    critical_gaps: List[str]


class TeamMemberAddIn(BaseModel):
    user_id: int
    role_title: str


# --- Trust & Safety Schemas ---

class TrustReportCreate(BaseModel):
    target_type: str = Field(..., pattern="^(opportunity|user|project|message)$")
    target_id: str
    target_name: Optional[str] = None
    reason: str = Field(..., pattern="^(spam|scam_fee|inappropriate|impersonation|harassment)$")
    details: Optional[str] = None


class TrustReportOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    reporter_id: int
    reporter_name: Optional[str] = None
    target_type: str
    target_id: str
    target_name: Optional[str] = None
    reason: str
    details: Optional[str] = None
    status: str
    admin_notes: Optional[str] = None
    created_at: datetime


class TrustReportUpdate(BaseModel):
    status: str = Field(..., pattern="^(pending|reviewed|action_taken|dismissed)$")
    admin_notes: Optional[str] = None


class ContentScanIn(BaseModel):
    text: str


class ContentScanOut(BaseModel):
    is_safe: bool
    flagged_reasons: List[str]
    safety_score: int
    sanitized_text: Optional[str] = None

