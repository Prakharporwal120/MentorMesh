import re
from typing import Dict, Any, List, Optional
from ..models import User
from .llm_provider import llm_service

def generate_career_advice(user: User, user_prompt: str, recent_history: Optional[List[Dict[str, str]]] = None) -> str:
    """
    MentorMesh AI Career Advisor Service.
    Produces profile-grounded, actionable, explainable career guidance.
    Integrates external LLM if available; otherwise uses deterministic expert heuristics.
    """
    user_name = user.full_name or "Student"
    target_role = user.target_role or "Software Engineer"
    skills_raw = user.skills or "Python, Problem Solving, Web Development"
    skills = [s.strip() for s in re.split(r'[,;\n]+', skills_raw) if s.strip()]
    career_goal = user.career_goal or f"Land a high-impact role as a {target_role}"
    institution = user.institution_name or "University"
    experience = user.experience_years or 0

    # If external LLM is configured and available, we can query it
    if llm_service.is_external_available():
        context = {
            "name": user_name,
            "target_role": target_role,
            "skills": skills,
            "career_goal": career_goal,
            "prompt": user_prompt
        }
        res = llm_service.analyze_startup_idea(context)
        if res and isinstance(res, str):
            return res

    prompt_lower = user_prompt.lower()

    # Intent 1: Skill Gaps & Technical Preparation
    if any(k in prompt_lower for k in ["skill", "missing", "gap", "learn", "roadmap", "tech stack", "study"]):
        # Identify common requirements for target_role
        benchmark_skills = {
            "full-stack": ["React", "FastAPI", "Docker", "PostgreSQL", "Redis", "TypeScript", "CI/CD"],
            "ai": ["Python", "PyTorch", "Machine Learning", "Transformers", "SQL", "MLOps", "Pandas"],
            "devops": ["Docker", "Kubernetes", "AWS", "Terraform", "Linux", "CI/CD pipelines", "Prometheus"],
            "backend": ["Python", "Go", "PostgreSQL", "System Design", "Microservices", "Redis", "Kafka"],
            "frontend": ["React", "TypeScript", "TailwindCSS", "Next.js", "Web Performance", "State Management"]
        }
        
        # Match target_role to key domain
        matched_domain = "full-stack"
        for key in benchmark_skills:
            if key in target_role.lower():
                matched_domain = key
                break
                
        required = benchmark_skills.get(matched_domain, benchmark_skills["full-stack"])
        user_skills_lower = [s.lower() for s in skills]
        overlap = [r for r in required if r.lower() in user_skills_lower]
        missing = [r for r in required if r.lower() not in user_skills_lower]
        
        advice = f"### 🎯 Tailored Skill Analysis for **{target_role}**\n\n"
        advice += f"Hello **{user_name}**! Based on your profile and career goal (*{career_goal}*), here is an actionable breakdown of your technical readiness:\n\n"
        
        advice += f"#### ✅ Verified Strengths You Bring ({len(overlap)} skills)\n"
        if overlap:
            for s in overlap:
                advice += f"- **{s}**: Strong foundation already noted in your profile.\n"
        else:
            advice += f"- Foundational competencies in: {', '.join(skills[:3]) if skills else 'General Programming'}.\n"
            
        advice += f"\n#### 🚀 High-Priority Skill Gaps to Close ({len(missing)} skills)\n"
        for m in missing[:4]:
            advice += f"- **{m}**: Critical industry requirement for high-scale {target_role} positions.\n"
            
        advice += "\n#### 📋 Your Next 30-Day Action Plan\n"
        advice += f"1. **Mini-Project Milestone:** Build a production-grade service incorporating **{missing[0] if missing else 'Distributed Caching'}**.\n"
        advice += f"2. **Evidence Showcase:** Deploy the project with live demo links and a comprehensive README in your **Proof-of-Skill Portfolio**.\n"
        advice += f"3. **Alumni Validation:** Schedule a 20-minute mock architecture review with a verified MentorMesh alumnus in the **{target_role}** track."
        return advice

    # Intent 2: Mock Interview & System Design Prep
    elif any(k in prompt_lower for k in ["interview", "mock", "system design", "questions", "prep", "behavioral"]):
        advice = f"### 🎙️ Mentor Interview & Architecture Prep Guide\n\n"
        advice += f"Preparing for a technical conversation in your target track (**{target_role}**)? Here is a battle-tested structure:\n\n"
        advice += "#### 1. Core Technical Focus Areas\n"
        advice += f"- **System Architecture:** Explain how you would design an API handling 10k requests/sec using your skills ({', '.join(skills[:3])}).\n"
        advice += "- **Data Modeling:** Trade-offs between relational consistency (PostgreSQL) vs key-value caching (Redis).\n"
        advice += "- **Failure Modes:** How your application degrades gracefully under network timeouts or database locks.\n\n"
        advice += "#### 2. High-Yield Questions to Ask an Alumni Mentor\n"
        advice += f"1. *'When your team interviews junior-to-mid candidates for {target_role}, what separates top 5% candidates from the rest?'*\n"
        advice += "2. *'What are the most common architecture mistakes you see candidates make in system design rounds?'*\n"
        advice += "3. *'How does your engineering team measure code quality and production readiness during code reviews?'*\n\n"
        advice += "💡 **Pro Tip:** Use MentorMesh's **Networking Message Generator** to send a structured inquiry specifically highlighting your discussion agenda!"
        return advice

    # Intent 3: Cold Outreach & Networking Strategy
    elif any(k in prompt_lower for k in ["message", "cold", "outreach", "reach out", "connect", "email", "mentor"]):
        advice = f"### ✉️ Warm Alumni Outreach Playbook\n\n"
        advice += f"Reaching out to alumni from **{institution}** or top tech companies? Follow the **3-Point Connection Formula**:\n\n"
        advice += "1. **Specific Commonality:** Mention their current company, college connection, or a specific talk/article they shared.\n"
        advice += f"2. **Specific Agenda (No Vague 'Can I pick your brain'):** Reference your current target role (**{target_role}**) and ask for feedback on one specific topic (e.g. system design or career transition).\n"
        advice += "3. **Low-Friction Ask:** Offer a concise 15-minute Google Meet/Zoom call with specific days/times.\n\n"
        advice += "#### Example Outreach Template:\n"
        advice += f"> *\"Hi [Mentor Name], I'm {user_name}, studying at {institution} and focusing on {target_role}. I saw your work at [Company] and would love 15 minutes of guidance on how you approached system architecture transitions. Looking forward to learning from your journey!\"*\n\n"
        advice += "✨ *You can generate customized drafts in 4 tailored tones on the **Message Generator** page!*"
        return advice

    # Intent 4: Portfolio & Proof-of-Skill
    elif any(k in prompt_lower for k in ["portfolio", "project", "github", "resume", "proof"]):
        advice = f"### 💻 Proof-of-Skill Portfolio Blueprint for **{target_role}**\n\n"
        advice += f"Recruiters look for verifiable execution, not generic tutorial clones. Here are 3 high-impact project ideas for **{user_name}**:\n\n"
        advice += f"1. **Real-Time Collaborative Dashboard**\n"
        advice += f"   - *Tech:* {skills[0] if skills else 'React'}, WebSocket, Redis Pub/Sub.\n"
        advice += "   - *Key Proof:* Handles concurrent client state synchronization with optimistic UI updates.\n\n"
        advice += f"2. **High-Throughput Async Task Queue**\n"
        advice += f"   - *Tech:* {skills[1] if len(skills)>1 else 'FastAPI'}, Celery/Worker, Docker.\n"
        advice += "   - *Key Proof:* Retry backoffs, dead-letter queues, and health metrics monitoring.\n\n"
        advice += "3. **Explainable Recommendation Service**\n"
        advice += "   - *Tech:* Multi-signal heuristic scoring or vector embeddings.\n"
        advice += "   - *Key Proof:* Transparent match score breakdowns and human-readable reasoning.\n\n"
        advice += "📌 *Add these to your **Proof-of-Skill Portfolio** tab with live deployment and GitHub code links to earn verified recruiter trust badges!*"
        return advice

    # Default: Comprehensive Strategic Career Guidance
    else:
        advice = f"### 🚀 MentorMesh Career Advisory: Strategic Next Steps for **{user_name}**\n\n"
        advice += f"Target Role: **{target_role}** | Track: **{user.target_industry or 'Technology'}** | Current Focus: *{career_goal}*\n\n"
        advice += "Here is your 3-pillar career acceleration roadmap:\n\n"
        advice += f"1. **Skill Calibration:** Benchmark your skills against live listings using the **Skill-Gap Analyzer**. Focus on closing gaps in cloud deployment and distributed architectures.\n"
        advice += f"2. **Targeted Mentorship:** Connect with verified alumni mentors on MentorMesh who currently work in your dream domain for 1-on-1 mock interviews.\n"
        advice += f"3. **Teammate Collaboration:** Join or initiate a project on the **Co-Founder & Teammate Finder** to build multidisciplinary portfolio proof.\n\n"
        advice += "💬 *Ask me anything specific, such as:*\n"
        advice += "- *\"What skills am I missing for Cloud DevOps?\"*\n"
        advice += "- *\"How do I prepare for a mock system design interview?\"*\n"
        advice += "- *\"Suggest high-impact portfolio projects using React and FastAPI.\"*\n"
        advice += "- *\"How do I write cold outreach messages to alumni?\"*"
        return advice
