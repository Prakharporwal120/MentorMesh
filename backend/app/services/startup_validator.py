from typing import Dict, Any
from .llm_provider import llm_service

def generate_startup_validation_report(idea: Dict[str, Any]) -> Dict[str, Any]:
    """
    Deterministic Idea-to-Startup Validation Engine.
    Produces a comprehensive 14-section strategic roadmap and hypothesis report.
    Integrates external LLM if available, otherwise runs robust local synthesis.
    """
    title = idea.get("title", "Startup Initiative")
    target_audience = idea.get("target_audience", "Early Adopters")
    problem = idea.get("problem_statement", "")
    solution = idea.get("proposed_solution", "")
    industry = idea.get("industry", "Technology")
    stage = idea.get("stage", "Idea Validation")
    budget = idea.get("budget", "Bootstrapped")
    skills = idea.get("available_skills", "Technical Architecture")

    # If external LLM is configured, attempt call
    if llm_service.is_external_available():
        res = llm_service.analyze_startup_idea(idea)
        if res:
            return res

    # High quality deterministic synthesis based on input parameters
    report = {
        "title": title,
        "metadata": {
            "industry": industry,
            "target_audience": target_audience,
            "stage": stage,
            "budget": budget,
            "available_skills": skills
        },
        "sections": {
            "problem_clarity": {
                "title": "1. Problem Statement Clarity & Validation",
                "content": f"The core friction identified is: '{problem}'. This affects {target_audience} directly by consuming unnecessary time, increasing costs, and creating operational bottlenecks. Current satisfaction with workarounds remains low.",
                "status": "Hypothesis — Needs 10+ Customer Interviews"
            },
            "target_customer_profile": {
                "title": "2. Target Customer Profile (ICP)",
                "content": f"Primary ICP: {target_audience}. Characteristics include high intent to automate manual processes, budget flexibility for proven efficiency, and digital-first adoption habits.",
                "personas": [
                    {"role": "Primary Buyer", "pain": "Lacks transparent tools and suffers high search friction"},
                    {"role": "End User", "pain": "Needs fast, explainable results with minimal onboarding overhead"}
                ]
            },
            "problem_solution_fit": {
                "title": "3. Problem-Solution Fit Hypotheses",
                "hypotheses": [
                    f"H1: Providing '{solution}' will reduce user evaluation time by over 50%.",
                    "H2: Users are willing to switch from fragmented legacy tools to an integrated ecosystem.",
                    "H3: Transparent explainability increases user trust and retention significantly."
                ]
            },
            "alternatives_and_competitors": {
                "title": "4. Existing Alternatives & Market Hypotheses",
                "content": "Current alternatives rely primarily on manual spreadsheets, generic classifieds, or fragmented social networks. These suffer from low signal-to-noise ratios, unverified credentials, and absence of explainable matching.",
                "competitor_types": [
                    {"category": "Legacy Platforms", "limitation": "High noise, opaque algorithms, no skill-gap roadmapping"},
                    {"category": "Manual Networks & Spreadsheets", "limitation": "Zero automated matching, unscalable, stale data"}
                ]
            },
            "differentiation": {
                "title": "5. Differentiation & Moat Hypotheses",
                "content": f"MentorMesh Opportunity Graph integration allows {title} to surface explainable relationships (People → Skills → Opportunities) rather than simple keyword matches.",
                "key_advantages": [
                    "Explainable Match Scoring (transparent 0-100% breakdown)",
                    "Integrated Proof-of-Skill portfolio rather than unverifiable resume claims",
                    "Collaborative Ecosystem linking candidates, founders, and mentors"
                ]
            },
            "customer_interview_questions": {
                "title": "6. Suggested Customer Discovery Questions",
                "questions": [
                    f"1. How do you currently solve: '{problem[:60]}...'?",
                    "2. What is the hardest part about your current workflow, and how much time/money does it cost you weekly?",
                    "3. When was the last time you tried solving this, and what tool or method failed you?",
                    f"4. If a solution provided '{solution[:60]}...', what would be the first metric you would use to judge its success?",
                    "5. Who else on your team or in your circle experiences this exact pain point?"
                ]
            },
            "mvp_feature_prioritization": {
                "title": "7. MVP Feature Prioritization Matrix",
                "must_have": [
                    "Core workflow engine demonstrating immediate value",
                    "Self-serve onboarding & friction-free profile creation",
                    "Explainable recommendation & match summary"
                ],
                "nice_to_have": [
                    "Automated email notifications and digests",
                    "Public portfolio link sharing with OpenGraph previews"
                ],
                "omit_for_now": [
                    "Complex custom billing contracts",
                    "Multi-tier enterprise Single Sign-On (SSO)"
                ]
            },
            "initial_business_model": {
                "title": "8. Initial Business Model",
                "model_type": "B2B / B2C Freemium with Pro Subscription Tier",
                "description": "Free baseline access for individuals to build liquidity, with paid monthly subscriptions for power users, recruiters, and startups looking for advanced discovery filters and candidate pipeline tools."
            },
            "revenue_hypotheses": {
                "title": "9. Revenue Hypotheses & Monetization",
                "projections": [
                    {"stream": "Startup Pro Subscriptions", "price": "₹1,499 - ₹2,999/month ($20-$40/mo)", "target": "Early-stage hiring teams"},
                    {"stream": "Featured Opportunity Listings", "price": "₹499/listing", "target": "High-urgency founders"},
                    {"stream": "Institution License", "price": "Custom annual agreement", "target": "Colleges & placement cells"}
                ],
                "disclaimer": "All pricing and revenue numbers are strategic hypotheses subject to customer discovery validation."
            },
            "risks_and_assumptions": {
                "title": "10. Key Strategic Risks & Critical Assumptions",
                "risks": [
                    {"risk": "Cold-start marketplace liquidity", "mitigation": "Seed initial cohort via university partnerships and invite-only beta"},
                    {"risk": "User self-reporting accuracy", "mitigation": "Proof-of-skill portfolio with GitHub/demo links and evidence markers"},
                    {"risk": "Retention drop-off post match", "mitigation": "Continuous skill-gap tracking, learning roadmaps, and peer community"}
                ]
            },
            "experiment_plan": {
                "title": "11. Validation Experiment Plan",
                "experiments": [
                    {"name": "Concierge Smoke Test", "goal": "Manually match 15 users to validate if perceived value matches anticipation"},
                    {"name": "Landing Page Conversion Test", "goal": "Drive 100 targeted visits to measure signup conversion rate (Benchmark: >15%)"},
                    {"name": "Pilot Cohort Activation", "goal": "Onboard 1 university club or accelerator batch to measure weekly active usage"}
                ]
            },
            "validation_metrics": {
                "title": "12. Core Validation Metrics (KPIs)",
                "metrics": [
                    {"kpi": "Discovery-to-Action Rate", "target": "> 25% of viewers apply or connect"},
                    {"kpi": "Recommendation Relevance Rating", "target": "> 80% rated 'Helpful' or 'Accurate'"},
                    {"kpi": "7-Day Return Rate", "target": "> 30% weekly active engagement"}
                ]
            },
            "team_roles_needed": {
                "title": "13. Suggested Team Roles & Skill Gaps",
                "roles": [
                    {"role": "Product & Growth Lead", "focus": "Customer discovery, community distribution, university outreach"},
                    {"role": "Full-Stack Engineer", "focus": "Fast iteration of matching engine and responsive UI"},
                    {"role": "Domain Advisor / Mentor", "focus": "Access to early pilot customers and industry credibility"}
                ]
            },
            "execution_roadmap_30_days": {
                "title": "14. 30-Day Lean Execution Sprint",
                "weeks": [
                    {"week": "Week 1", "focus": "Conduct 15 customer discovery interviews using the discovery questions. Map explicit quotes to pain points."},
                    {"week": "Week 2", "focus": "Assemble lightweight MVP with core matching and onboarding. Test with 5 interviewees."},
                    {"week": "Week 3", "focus": "Launch beta pilot with first 50 users. Monitor discovery-to-action rate and gather bug reports."},
                    {"week": "Week 4", "focus": "Evaluate cohort retention, iterate on highest-dropoff screen, and prepare seed pitch deck."}
                ]
            }
        }
    }
    return report
