import json
import logging
from sqlalchemy.orm import Session
from .models import (
    User, AlumniProfile, StudentProfile, MentorshipRequest,
    Opportunity, Application, SavedOpportunity, Project,
    CollaborationProject, CollaborationJoinRequest,
    LearningRoadmap, RoadmapItem, StartupIdea, Notification
)
from .auth import hash_password
from .services.startup_validator import generate_startup_validation_report

logger = logging.getLogger("seed_data")

def seed_database(db: Session, force: bool = False):
    """
    Idempotent database seeding for MentorMesh AI and MentorMesh.
    Creates rich interconnected synthetic demo data for students, mentors, founders, recruiters, and college admins.
    """
    if force:
        # Clear existing tables for a clean idempotent reset
        db.query(Notification).delete()
        db.query(RoadmapItem).delete()
        db.query(LearningRoadmap).delete()
        db.query(StartupIdea).delete()
        db.query(CollaborationJoinRequest).delete()
        db.query(CollaborationProject).delete()
        db.query(SavedOpportunity).delete()
        db.query(Application).delete()
        db.query(Opportunity).delete()
        db.query(Project).delete()
        db.query(MentorshipRequest).delete()
        db.query(StudentProfile).delete()
        db.query(AlumniProfile).delete()
        db.query(User).delete()
        db.commit()

    existing_users = db.query(User).count()
    if existing_users > 0 and not force:
        logger.info("Database already contains users. Skipping demo seed.")
        return

    default_pw = hash_password("demo123")

    # ========================================================
    # 1. CORE DEMO USERS (Supporting All 6 Roles + Admin)
    # ========================================================

    # A. Demo Student: Alex Rivera
    student1 = User(
        email="student@mentormesh.edu",
        hashed_password=default_pw,
        full_name="Alex Rivera",
        role="student",
        headline="Senior CS Undergrad | Aspiring Full-Stack & Cloud Engineer",
        bio="[Demo Student] 4th-year Computer Science student eager to build distributed systems, modern web platforms, and cloud infrastructure.",
        avatar_url="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80",
        location="Austin, TX",
        remote_preference="flexible",
        institution_name="Texas Tech University",
        skills="React, Python, FastAPI, SQL, Git, JavaScript, TailwindCSS",
        experience_years=1,
        target_role="Full-Stack Software Engineer",
        target_industry="Technology",
        career_goal="Full-Stack Software Engineer at high-scale tech company",
        github_url="https://github.com/demo-alex-rivera",
        portfolio_url="https://alexrivera.dev",
        linkedin_url="https://linkedin.com/in/demo-alex-rivera",
        subscription_tier="free"
    )
    db.add(student1)
    db.flush()

    student_prof1 = StudentProfile(
        user_id=student1.id,
        major="Computer Science",
        graduation_year=2026,
        career_goal="Full-Stack Software Engineer at high-scale tech company",
        target_industry="Technology",
        skills_to_learn="React, FastAPI, Docker, System Design, Cloud Architecture"
    )
    db.add(student_prof1)

    # Backward compatibility alias for original test suite
    legacy_student = db.query(User).filter_by(email="student@mentormesh.edu").first()
    if not legacy_student:
        legacy_student = User(
            email="student@mentormesh.edu",
            hashed_password=default_pw,
            full_name="Alex Rivera",
            role="student",
            headline="Aspiring Full-Stack Engineer",
            bio="[Demo Student] Computer Science major.",
            skills="React, Python, FastAPI, Docker"
        )
        db.add(legacy_student)
        db.flush()
        db.add(StudentProfile(
            user_id=legacy_student.id,
            major="Computer Science",
            graduation_year=2026,
            career_goal="Full-Stack Software Engineer",
            target_industry="Technology",
            skills_to_learn="React, FastAPI, Docker, System Design"
        ))

    # B. Demo Job Seeker / Professional: Alex Chen
    job_seeker = User(
        email="alex.chen@mentormesh.edu",
        hashed_password=default_pw,
        full_name="Alex Chen",
        role="professional",
        headline="Mid-Level Full Stack Developer | 2+ Years Exp",
        bio="[Demo Professional] Experienced in building resilient React frontend applications and RESTful backend microservices. Seeking senior engineering opportunities.",
        avatar_url="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=250&auto=format&fit=crop&q=80",
        location="Seattle, WA",
        remote_preference="remote",
        institution_name="University of Washington",
        skills="TypeScript, React, Python, PostgreSQL, AWS, Docker, Next.js",
        experience_years=2,
        target_role="Senior Full-Stack Engineer",
        target_industry="Technology",
        career_goal="Senior Backend or Full-Stack Lead at early-stage growth startup",
        github_url="https://github.com/demo-alex-chen",
        subscription_tier="pro"
    )
    db.add(job_seeker)
    db.flush()

    # C. Demo Startup Founder: Sarah Lin
    founder = User(
        email="sarah.founder@mentormesh.edu",
        hashed_password=default_pw,
        full_name="Sarah Lin",
        role="founder",
        headline="Founder & CEO @ HealthPulse AI | Ex-Stanford BioDesign",
        bio="[Demo Founder] Building AI-augmented clinical documentation tools for outpatient clinics. Passionate about health equity and early-stage startup collaboration.",
        avatar_url="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=250&auto=format&fit=crop&q=80",
        location="San Francisco, CA",
        remote_preference="hybrid",
        institution_name="Stanford University",
        skills="Product Strategy, Healthcare AI, Team Building, Fundraising, Python",
        experience_years=5,
        target_role="Startup Founder",
        target_industry="HealthTech",
        career_goal="Scale HealthPulse AI to 50 clinics across the US",
        subscription_tier="pro"
    )
    db.add(founder)
    db.flush()

    # D. Demo Mentor / Alumni: Marcus Vance
    marcus = User(
        email="marcus.vance@mentormesh.edu",
        hashed_password=default_pw,
        full_name="Marcus Vance",
        role="mentor",
        headline="Staff Software Engineer @ CloudScale Systems | Ex-Meta",
        bio="[Demo Mentor] 8+ years scaling distributed backends. Dedicated to mentoring first-generation students in system design and behavioral interviewing.",
        avatar_url="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250&auto=format&fit=crop&q=80",
        location="San Francisco, CA",
        remote_preference="flexible",
        institution_name="UC Berkeley",
        skills="Python, Go, System Design, Cloud Architecture, Distributed Systems, FastAPI, Docker",
        experience_years=8,
        target_role="Staff Engineer",
        target_industry="Technology",
        career_goal="Empower the next generation of platform architects"
    )
    db.add(marcus)
    db.flush()

    marcus_profile = AlumniProfile(
        user_id=marcus.id,
        company="CloudScale Systems",
        current_role="Staff Software Engineer",
        industry="Technology",
        graduation_year=2018,
        degree="B.S. in Computer Science",
        location="San Francisco, CA",
        linkedin_url="https://linkedin.com/in/demo-marcus-vance",
        years_of_experience=8,
        is_available_for_mentorship=True,
        mentoring_interests="System Design, Mock Technical Interviews, Transition into Big Tech, Resume Review",
        skills="Python, Go, System Design, Cloud Architecture, Distributed Systems, FastAPI, Docker"
    )
    db.add(marcus_profile)

    # Legacy alias for tests
    legacy_alumni = db.query(User).filter_by(email="alumni@mentormesh.edu").first()
    if not legacy_alumni:
        legacy_alumni = User(
            email="alumni@mentormesh.edu",
            hashed_password=default_pw,
            full_name="Marcus Vance",
            role="alumni",
            headline="Staff Software Engineer at CloudScale Systems",
            bio="[Demo Alumnus] 8+ years experience.",
            skills="Python, Go, System Design, Cloud Architecture, FastAPI, Docker"
        )
        db.add(legacy_alumni)
        db.flush()
        db.add(AlumniProfile(
            user_id=legacy_alumni.id,
            company="CloudScale Systems",
            current_role="Staff Software Engineer",
            industry="Technology",
            graduation_year=2018,
            degree="B.S. in Computer Science",
            location="San Francisco, CA",
            years_of_experience=8,
            is_available_for_mentorship=True,
            mentoring_interests="System Design, Resume Review",
            skills="Python, Go, System Design, Cloud Architecture, Distributed Systems, FastAPI, Docker"
        ))

    # E. Demo Mentor 2: Elena Rostova
    elena = User(
        email="elena.mentor@mentormesh.edu",
        hashed_password=default_pw,
        full_name="Elena Rostova",
        role="mentor",
        headline="Senior ML Scientist @ Vertex AI | PhD in Computer Vision",
        bio="[Demo Mentor] ML research scientist focused on large vision-language models and edge inference. Happy to guide students targeting applied AI careers.",
        avatar_url="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=250&auto=format&fit=crop&q=80",
        location="New York, NY",
        remote_preference="remote",
        institution_name="Columbia University",
        skills="Python, Machine Learning, PyTorch, Deep Learning, MLOps, Computer Vision",
        experience_years=6
    )
    db.add(elena)
    db.flush()

    elena_profile = AlumniProfile(
        user_id=elena.id,
        company="Vertex AI",
        current_role="Senior Machine Learning Scientist",
        industry="Data Science & AI",
        graduation_year=2019,
        degree="M.S. & PhD in Artificial Intelligence",
        location="New York, NY",
        linkedin_url="https://linkedin.com/in/demo-elena-rostova",
        years_of_experience=6,
        is_available_for_mentorship=True,
        mentoring_interests="AI/ML Career Roadmaps, Grad School Advice, Research Paper Guidance, Machine Learning",
        skills="Python, PyTorch, Machine Learning, Deep Learning, MLOps, Computer Vision, SQL"
    )
    db.add(elena_profile)

    # F. Demo Recruiter: Rachel Hunt
    recruiter = User(
        email="recruiter@mentormesh.edu",
        hashed_password=default_pw,
        full_name="Rachel Hunt",
        role="recruiter",
        headline="Head of Talent Acquisition @ CloudScale AI",
        bio="[Demo Recruiter] Partnering with university engineering programs to discover exceptional talent. Transparent, skill-based hiring advocate.",
        avatar_url="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=250&auto=format&fit=crop&q=80",
        location="Austin, TX",
        institution_name="CloudScale Systems",
        skills="Technical Recruiting, Candidate Experience, Skill Evaluation",
        subscription_tier="pro"
    )
    db.add(recruiter)
    db.flush()

    # G. Demo College Administrator: Dean Sharma
    college_admin = User(
        email="dean.sharma@mentormesh.edu",
        hashed_password=default_pw,
        full_name="Dr. Rajesh Sharma",
        role="college_admin",
        headline="Dean of Career Advancement & Corporate Partnerships",
        bio="[Demo College Administrator] Overseeing student placement readiness and industry internships across 2,400+ STEM students.",
        avatar_url="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=250&auto=format&fit=crop&q=80",
        location="Chicago, IL",
        institution_name="Midwestern University Institute of Technology",
        skills="Higher Education, Placement Strategy, Corporate Relations",
        subscription_tier="institutional"
    )
    db.add(college_admin)
    db.flush()

    # H. Demo Admin: Moderator
    admin = User(
        email="admin@mentormesh.edu",
        hashed_password=default_pw,
        full_name="MentorMesh Admin",
        role="admin",
        headline="Platform Operations & Trust Specialist",
        bio="[Demo Admin] Managing ecosystem integrity, compliance, and verified listings.",
        skills="System Administration, Trust & Safety"
    )
    db.add(admin)
    db.flush()

    # ========================================================
    # 2. OPPORTUNITIES (Jobs, Internships, Hackathons, Collabs)
    # ========================================================
    opp1 = Opportunity(
        creator_id=recruiter.id,
        organization_name="CloudScale AI",
        title="Junior Full-Stack Engineer",
        opportunity_type="full_time",
        description="Join our core platform squad building high-throughput distributed microservices and dynamic React dashboards. You will work alongside staff engineers to implement clean REST APIs, optimize PostgreSQL queries, and ship user-facing analytics features.",
        required_skills="React, Python, FastAPI, SQL, Git, Docker",
        preferred_experience="0-2 years",
        location="Austin, TX",
        work_mode="hybrid",
        compensation="₹12,00,000 - ₹18,00,000 / $85,000 - $110,000",
        deadline="Nov 30, 2026",
        eligibility="Graduating 2025-2026 or equivalent practical portfolio experience.",
        status="published",
        is_featured=True
    )
    db.add(opp1)

    opp2 = Opportunity(
        creator_id=recruiter.id,
        organization_name="Vertex AI Labs",
        title="Machine Learning Research Intern",
        opportunity_type="internship",
        description="Collaborate with senior research scientists on transformer fine-tuning, benchmark evaluation, and multimodal vision-language models. Interns publish research findings and ship production code.",
        required_skills="Python, PyTorch, Machine Learning, Deep Learning, SQL",
        preferred_experience="Current Student or Recent Grad",
        location="New York, NY",
        work_mode="remote",
        compensation="₹50,000/mo ($4,500/mo)",
        deadline="Dec 15, 2026",
        eligibility="Undergraduate or Master's students in CS, AI, Math, or Data Science.",
        status="published",
        is_featured=True
    )
    db.add(opp2)

    opp3 = Opportunity(
        creator_id=founder.id,
        organization_name="HealthPulse AI",
        title="Founding Frontend Engineer",
        opportunity_type="startup_collab",
        description="We are seeking an ambitious frontend engineer to craft our clinician-facing dashboard in React and TailwindCSS. You will directly interview doctors and translate user feedback into lightning-fast workflows.",
        required_skills="React, TypeScript, CSS/HTML, UI/UX Design, REST APIs",
        preferred_experience="1-3 years or strong GitHub portfolio",
        location="San Francisco, CA",
        work_mode="remote",
        compensation="Competitive Equity (1.5% - 3.0%) + Stipend",
        deadline="Dec 31, 2026",
        eligibility="Proven ability to ship standalone web apps and intuitive UX.",
        status="published",
        is_featured=False
    )
    db.add(opp3)

    opp4 = Opportunity(
        creator_id=admin.id,
        organization_name="Global Tech Sprint 2026",
        title="NextGen AI Hackathon & Innovation Sprint",
        opportunity_type="hackathon",
        description="48-hour global virtual hackathon focused on building explainable AI applications for healthcare, climate resilience, and education. ₹5,00,000 ($60,000) total prize pool and VC mentorship for top 3 teams.",
        required_skills="Python, React, Rapid Prototyping, APIs, Problem Solving",
        preferred_experience="All Skill Levels",
        location="Global Virtual",
        work_mode="remote",
        compensation="₹5,00,000 in Prizes & Cloud Credits",
        deadline="Nov 20, 2026",
        eligibility="Open to students, developers, and early-stage startup founders worldwide.",
        status="published",
        is_featured=True
    )
    db.add(opp4)

    opp5 = Opportunity(
        creator_id=recruiter.id,
        organization_name="Nexus Health Informatics",
        title="Cloud Infrastructure & DevOps Intern",
        opportunity_type="internship",
        description="Help automate secure CI/CD pipelines, containerize backend microservices with Docker, and monitor Kubernetes clusters on AWS. Outstanding mentoring environment.",
        required_skills="Docker, Linux, AWS, Python, CI/CD, Git",
        preferred_experience="Entry Level",
        location="Seattle, WA",
        work_mode="hybrid",
        compensation="₹35,000/mo ($3,200/mo)",
        deadline="Jan 15, 2027",
        eligibility="Knowledge of containerization and command line scripting.",
        status="published",
        is_featured=False
    )
    db.add(opp5)
    db.flush()

    # ========================================================
    # 3. PROOF-OF-SKILL PORTFOLIO PROJECTS
    # ========================================================
    proj1 = Project(
        user_id=student1.id,
        title="Distributed Event Broker & Analytics Engine",
        description="Architected a fault-tolerant message streaming queue with Python and FastAPI, handling 15,000 req/sec with WebSocket real-time visualizers.",
        skills_demonstrated="Python, FastAPI, Docker, Distributed Systems, WebSockets",
        role_contribution="Sole Architect & Backend Developer",
        repo_url="https://github.com/demo-alex-rivera/distributed-event-broker",
        live_url="https://eventbroker-demo.mentormesh.edu",
        completion_date="May 2026",
        verified=True
    )
    db.add(proj1)

    proj2 = Project(
        user_id=student1.id,
        title="MentorMesh Explainable Match Visualizer",
        description="Interactive graph visualizer mapping nodes and edges between candidate competencies, open job requirements, and mentor skill graphs in React.",
        skills_demonstrated="React, JavaScript, Data Visualization, CSS/HTML, REST APIs",
        role_contribution="Frontend Lead",
        repo_url="https://github.com/demo-alex-rivera/opportunity-graph-ui",
        live_url="https://graph-demo.mentormesh.edu",
        completion_date="August 2026",
        verified=True
    )
    db.add(proj2)

    proj3 = Project(
        user_id=job_seeker.id,
        title="Cloud Infrastructure Terraform Orchestrator",
        description="Infrastructure-as-Code modules automating multi-region AWS VPC peering, RDS replication, and EKS cluster provisioning with zero downtime.",
        skills_demonstrated="AWS, Docker, Linux, Terraform, DevOps, Python",
        role_contribution="Lead DevOps Engineer",
        repo_url="https://github.com/demo-alex-chen/aws-iac-blueprints",
        completion_date="June 2026",
        verified=True
    )
    db.add(proj3)
    db.flush()

    # ========================================================
    # 4. COLLABORATION PROJECTS (Teammate & Co-Founder Finder)
    # ========================================================
    collab1 = CollaborationProject(
        creator_id=founder.id,
        title="CareSync AI: Real-Time Clinical Scribe",
        problem_statement="Outpatient physicians spend an average of 2.5 hours per day completing EHR documentation, driving physician burnout and reducing patient face time.",
        proposed_solution="Ambient audio capture + local LLM agent that formats structured SOAP clinical notes with 1-click EHR export and HIPAA compliance verification.",
        stage="prototype",
        required_skills="React, TypeScript, FastAPI, Python, WebSockets",
        roles_needed="Frontend Engineer, NLP Engineer, Clinical Advisor",
        commitment_hours="15-20 hrs/week",
        work_mode="remote",
        status="open"
    )
    db.add(collab1)

    collab2 = CollaborationProject(
        creator_id=student1.id,
        title="EcoRoute: Carbon-Optimized Campus Commuting",
        problem_statement="University campuses lack aggregated multimodal transit recommendations that optimize for both speed and carbon footprint.",
        proposed_solution="Mobile-first web application integrating campus shuttles, bike shares, and walking trails with real-time route optimization.",
        stage="idea",
        required_skills="React, Leaflet Maps, Python, Data Modeling",
        roles_needed="UI/UX Designer, Mobile Developer, Data Scientist",
        commitment_hours="8-10 hrs/week",
        work_mode="remote",
        status="open"
    )
    db.add(collab2)
    db.flush()

    join_req = CollaborationJoinRequest(
        project_id=collab1.id,
        applicant_id=job_seeker.id,
        proposed_role="Lead Frontend Engineer",
        message="Hi Sarah! I have built several responsive medical SaaS dashboards in React & TypeScript. Excited about reducing physician documentation burden.",
        status="pending"
    )
    db.add(join_req)

    # ========================================================
    # 5. APPLICATIONS & SAVED OPPORTUNITIES
    # ========================================================
    app1 = Application(
        opportunity_id=opp1.id,
        applicant_id=student1.id,
        cover_note="I am passionate about high-throughput distributed systems and have demonstrated practical code in my open-source event broker project.",
        status="shortlisted",
        feedback="Impressive GitHub portfolio and clean test suite on your projects!"
    )
    db.add(app1)

    app2 = Application(
        opportunity_id=opp2.id,
        applicant_id=student1.id,
        cover_note="Excited by multimodal AI research and eager to contribute to benchmark evaluations.",
        status="submitted"
    )
    db.add(app2)

    saved1 = SavedOpportunity(user_id=student1.id, opportunity_id=opp1.id)
    saved2 = SavedOpportunity(user_id=student1.id, opportunity_id=opp3.id)
    db.add(saved1)
    db.add(saved2)

    # ========================================================
    # 6. MENTORSHIP REQUESTS
    # ========================================================
    req1 = MentorshipRequest(
        student_id=student1.id,
        alumni_id=marcus.id,
        topic="System Design Mock Interview",
        message="Hi Marcus, I'm preparing for distributed systems interviews and would deeply value your feedback on scaling real-time web services.",
        status="accepted",
        response_note="Alex, your event broker project looks fantastic. Let's do a 45-minute mock design session this Thursday.",
        meeting_link="https://meet.google.com/demo-mentormesh-marcus"
    )
    db.add(req1)

    # ========================================================
    # 7. LEARNING ROADMAPS & CHECKLIST ITEMS
    # ========================================================
    roadmap = LearningRoadmap(
        user_id=student1.id,
        target_role="Full-Stack Software Engineer",
        target_industry="Technology"
    )
    db.add(roadmap)
    db.flush()

    rm_items = [
        RoadmapItem(
            roadmap_id=roadmap.id,
            skill_name="Docker & Containerization",
            priority="critical",
            learning_objective="Build multi-stage Dockerfiles and compose microservices with health checks.",
            practice_activity="Containerize your FastAPI and React applications into a docker-compose stack with networking.",
            estimated_hours=8,
            is_completed=True,
            resource_url="https://docs.docker.com/get-started/",
            project_idea="Dockerized full-stack starter template with hot reloading."
        ),
        RoadmapItem(
            roadmap_id=roadmap.id,
            skill_name="Distributed System Design",
            priority="critical",
            learning_objective="Master rate-limiting, message queues, database indexing, and caching strategies.",
            practice_activity="Implement token-bucket rate limiting in FastAPI with Redis cache fallback.",
            estimated_hours=16,
            is_completed=False,
            resource_url="https://github.com/donnemartin/system-design-primer",
            project_idea="Distributed URL shortener with analytics and Redis cache."
        ),
        RoadmapItem(
            roadmap_id=roadmap.id,
            skill_name="Cloud Infrastructure (AWS / GCP)",
            priority="recommended",
            learning_objective="Deploy containerized services to managed container platforms (ECS / Cloud Run).",
            practice_activity="Set up an automated GitHub Actions pipeline that deploys Docker containers to staging.",
            estimated_hours=12,
            is_completed=False,
            resource_url="https://aws.amazon.com/getting-started/",
            project_idea="CI/CD automated deployment workflow with automated test validation."
        ),
        RoadmapItem(
            roadmap_id=roadmap.id,
            skill_name="Database Query Optimization & Migrations",
            priority="recommended",
            learning_objective="Write clean SQLAlchemy 2.0 queries, compound indexes, and Alembic migrations.",
            practice_activity="Profile slow SQL queries with EXPLAIN ANALYZE and add appropriate compound indexes.",
            estimated_hours=6,
            is_completed=True,
            resource_url="https://docs.sqlalchemy.org/",
            project_idea="Benchmarked CRUD performance test script comparing indexed vs unindexed queries."
        )
    ]
    for item in rm_items:
        db.add(item)

    # ========================================================
    # 8. STARTUP VALIDATION LAB (Sarah's Startup Idea)
    # ========================================================
    idea_data = {
        "title": "HealthPulse AI",
        "target_audience": "Independent Outpatient Clinics & Primary Care Physicians",
        "problem_statement": "Clinicians spend 2+ hours daily on documentation, causing severe administrative burnout.",
        "proposed_solution": "Ambient voice recording with real-time SOAP note generation and seamless EHR export.",
        "geography": "United States & Canada",
        "industry": "HealthTech & Clinical AI",
        "stage": "Prototype Validation",
        "budget": "Bootstrapped (< $25,000 / ₹20 Lakhs)",
        "available_skills": "Clinical Informatics, React Frontend, Python Backend"
    }
    report = generate_startup_validation_report(idea_data)

    startup_idea = StartupIdea(
        founder_id=founder.id,
        title=idea_data["title"],
        target_audience=idea_data["target_audience"],
        problem_statement=idea_data["problem_statement"],
        proposed_solution=idea_data["proposed_solution"],
        geography=idea_data["geography"],
        industry=idea_data["industry"],
        stage=idea_data["stage"],
        budget=idea_data["budget"],
        available_skills=idea_data["available_skills"],
        analysis_json=json.dumps(report)
    )
    db.add(startup_idea)

    # ========================================================
    # 9. NOTIFICATIONS
    # ========================================================
    notifs = [
        Notification(
            user_id=student1.id,
            title="Application Shortlisted! 🚀",
            message="Your application for 'Junior Full-Stack Engineer' at CloudScale AI has been shortlisted for an interview.",
            link="/applications",
            is_read=False
        ),
        Notification(
            user_id=student1.id,
            title="Mentorship Request Accepted",
            message="Marcus Vance accepted your request regarding 'System Design Mock Interview'.",
            link="/requests",
            is_read=False
        ),
        Notification(
            user_id=founder.id,
            title="New Teammate Applicant",
            message="Alex Chen requested to join 'CareSync AI' as Lead Frontend Engineer.",
            link="/teammates",
            is_read=False
        ),
        Notification(
            user_id=recruiter.id,
            title="New Candidate Application",
            message="Alex Rivera submitted an application for 'Junior Full-Stack Engineer'.",
            link="/recruiter",
            is_read=True
        )
    ]
    for n in notifs:
        db.add(n)

    db.commit()
    logger.info("Successfully seeded complete MentorMesh AI synthetic ecosystem!")
