from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import CORS_ORIGINS
from .database import engine, Base, SessionLocal
from .seed_data import seed_database
from .routers import (
    auth, alumni, recommendations, requests, messages, users,
    opportunities, matching, teammates, roadmaps, startup_lab,
    portfolio, recruiter, college, admin, notifications, subscriptions,
    career_chat, team_skills, trust_safety, marketplace
)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize DB tables
    Base.metadata.create_all(bind=engine)
    # Seed fictional demo data idempotently
    db = SessionLocal()
    try:
        seed_database(db, force=False)
    finally:
        db.close()
    yield

app = FastAPI(
    title="MentorMesh AI API",
    description="Discover Your Potential. Connect with Opportunity. AI-powered talent discovery, career development, startup collaboration, and opportunity intelligence platform.",
    version="2.0.0",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Permits local frontend development effortlessly
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
app.include_router(auth.router)
app.include_router(opportunities.router)
app.include_router(matching.router)
app.include_router(teammates.router)
app.include_router(roadmaps.router)
app.include_router(startup_lab.router)
app.include_router(portfolio.router)
app.include_router(recruiter.router)
app.include_router(college.router)
app.include_router(admin.router)
app.include_router(notifications.router)
app.include_router(subscriptions.router)
app.include_router(career_chat.router)
app.include_router(team_skills.router)
app.include_router(trust_safety.router)
app.include_router(marketplace.router)

# Preserved Alumni & Mentorship Module Routers
app.include_router(alumni.router)
app.include_router(recommendations.router)
app.include_router(requests.router)
app.include_router(messages.router)
app.include_router(users.router)

@app.get("/")
def root():
    return {
        "project": "MentorMesh AI",
        "tagline": "Discover Your Potential. Connect with Opportunity.",
        "version": "2.0.0",
        "docs_url": "/docs",
        "status": "healthy",
        "modules": [
            "Opportunity Graph AI & Explainable Matching",
            "Alumni & Mentorship Network",
            "Teammate & Co-Founder Finder",
            "Skill-Gap Analyzer & Learning Roadmaps",
            "Idea-to-Startup Validation Lab",
            "Proof-of-Skill Portfolio",
            "Recruiter & Startup Pipeline Dashboard",
            "College & Placement Intelligence",
            "Administration & Moderation"
        ]
    }

@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "service": "MentorMesh AI API",
        "version": "2.0.0"
    }
