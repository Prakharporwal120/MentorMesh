import React from 'react';
import { Link } from 'react-router-dom';
import { Network, Briefcase, Sparkles, Users, Rocket, CheckCircle2, ShieldCheck, Cpu, ArrowRight } from 'lucide-react';

export default function FeaturesPage() {
  const features = [
    {
      icon: <Network size={28} color="#2563eb" />,
      title: "Opportunity Graph AI™",
      tagline: "Transparent Relationship Intelligence",
      description: "Maps people, verified skills, career targets, proof-of-skill projects, mentors, and startups into an explainable relationship graph. Explains the exact 'WHY' behind every match.",
      bullets: ["Configurable signal weights", "No blackbox bias", "Interactive visual explorer"]
    },
    {
      icon: <Briefcase size={28} color="#10b981" />,
      title: "Opportunity Discovery & Tracking",
      tagline: "Jobs, Internships, Hackathons & Collabs",
      description: "Multi-category opportunities engine with granular filtering by work format, skills, and compensation. Track application status timelines and withdraw when needed.",
      bullets: ["1-Click Profile Apply", "Save & Bookmark", "Real-Time Status Notifications"]
    },
    {
      icon: <Users size={28} color="#f59e0b" />,
      title: "Teammate & Co-Founder Finder",
      tagline: "Complementary Startup Teaming",
      description: "Connects ambitious builders based on complementary technical and business capabilities, shared problem domain interests, and availability commitment.",
      bullets: ["Project Collaboration Posts", "Role-Based Join Requests", "Team Member Management"]
    },
    {
      icon: <Sparkles size={28} color="#8b5cf6" />,
      title: "Alumni & Mentorship Network",
      tagline: "Mentorship Without Spam",
      description: "Retains and expands the proven MentorMesh alumni directory. Features structured mentorship requests, personalized cold outreach draft generator, and direct meeting links.",
      bullets: ["Personalized Message Generator", "Mock Interview Scheduling", "Verified Degree Markers"]
    },
    {
      icon: <CheckCircle2 size={28} color="#06b6d4" />,
      title: "Skill-Gap Analyzer & Learning Roadmaps",
      tagline: "Actionable Career Progression",
      description: "Analyzes requirements of any target job or opportunity against your declared skills. Generates prioritized practice exercises, milestone checklists, and time estimates.",
      bullets: ["Matched vs Missing Skills", "Curated Practice Activities", "Interactive Progress Tracker"]
    },
    {
      icon: <Rocket size={28} color="#ec4899" />,
      title: "Idea-to-Startup Validation Lab",
      tagline: "14-Section Lean Hypothesis Framework",
      description: "Allows founders to test startup ideas, define customer personas, prioritize MVP features, formulate revenue hypotheses, and generate a 30-day execution sprint roadmap.",
      bullets: ["Problem-Solution Fit Hypotheses", "Customer Interview Questions", "MVP Feature Prioritization"]
    }
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3.5rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '1100px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Product Capabilities
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-primary-900)', marginTop: '0.35rem' }}>
            Built for Transparent Opportunity Matching
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '680px', margin: '0.75rem auto 0 auto', fontSize: '1.05rem' }}>
            MentorMesh AI replaces opaque keyword search with explainable relationship intelligence and proof-of-skill validation.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.75rem'
        }}>
          {features.map((f, idx) => (
            <div key={idx} style={{
              backgroundColor: 'var(--color-white)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-gray-200)',
              padding: '2rem',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ marginBottom: '1.25rem' }}>{f.icon}</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
                  {f.tagline}
                </div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary-900)', margin: '0.25rem 0 0.75rem 0' }}>
                  {f.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {f.description}
                </p>

                <div style={{ borderTop: '1px solid var(--color-gray-100)', paddingTop: '1rem' }}>
                  {f.bullets.map((b, bIdx) => (
                    <div key={bIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.825rem', color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>
                      <CheckCircle2 size={14} color="#16a34a" /> {b}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
          <Link to="/signup" className="btn btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem', fontWeight: 700 }}>
            Start Exploring Opportunities Free <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
