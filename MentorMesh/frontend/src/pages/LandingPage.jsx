import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Network, 
  Briefcase, 
  Sparkles, 
  Users, 
  Rocket, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Layers, 
  Compass, 
  GraduationCap, 
  TrendingUp, 
  Building2,
  Code2,
  Cpu
} from 'lucide-react';
import { api } from '../services/api';
import OpportunityCard from '../components/OpportunityCard';
import OpportunityGraphVisualizer from '../components/OpportunityGraphVisualizer';

export default function LandingPage() {
  const [stats, setStats] = useState({
    total_opportunities: 12,
    total_alumni: 18,
    total_students: 45,
    accepted_requests: 14
  });
  const [featuredOpps, setFeaturedOpps] = useState([]);
  const [graphData, setGraphData] = useState(null);

  useEffect(() => {
    api.users.getStats()
      .then(res => setStats(res))
      .catch(() => {});

    api.opportunities.getAll({ limit: 3 })
      .then(res => setFeaturedOpps(res))
      .catch(() => {});

    // Sample Opportunity Graph preview for public landing page
    setGraphData({
      nodes: [
        { id: 'user_preview', label: 'You (Candidate)', type: 'user', subtext: 'Full-Stack & Cloud Focus' },
        { id: 'skill_react', label: 'React.js', type: 'skill' },
        { id: 'skill_python', label: 'Python / FastAPI', type: 'skill' },
        { id: 'skill_docker', label: 'Docker & DevOps', type: 'skill' },
        { id: 'opp_cloudscale', label: 'Junior Full-Stack Engineer', type: 'opportunity', subtext: 'CloudScale AI' },
        { id: 'opp_ml', label: 'Machine Learning Intern', type: 'opportunity', subtext: 'Vertex AI Labs' },
        { id: 'mentor_marcus', label: 'Marcus Vance', type: 'mentor', subtext: 'Staff Eng @ CloudScale' },
        { id: 'team_caresync', label: 'CareSync AI', type: 'team', subtext: 'HealthTech Startup' }
      ],
      edges: [
        { id: 'e1', source: 'user_preview', target: 'skill_react', relationship: 'has_skill' },
        { id: 'e2', source: 'user_preview', target: 'skill_python', relationship: 'has_skill' },
        { id: 'e3', source: 'user_preview', target: 'skill_docker', relationship: 'learning_skill' },
        { id: 'e4', source: 'opp_cloudscale', target: 'skill_react', relationship: 'requires_skill' },
        { id: 'e5', source: 'opp_cloudscale', target: 'skill_python', relationship: 'requires_skill' },
        { id: 'e6', source: 'mentor_marcus', target: 'skill_python', relationship: 'expert_in' },
        { id: 'e7', source: 'team_caresync', target: 'skill_react', relationship: 'seeking_role' },
        { id: 'e8', source: 'user_preview', target: 'opp_cloudscale', relationship: '92%_match' }
      ]
    });
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', color: 'var(--color-gray-800)' }}>
      {/* 1. HERO SECTION */}
      <section style={{
        background: 'linear-gradient(135deg, #071329 0%, #0a192f 50%, #0f2445 100%)',
        color: '#ffffff',
        padding: '5rem 0 4rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative background grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(59, 130, 246, 0.12) 1px, transparent 0)',
          backgroundSize: '28px 28px',
          opacity: 0.6
        }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '1080px', textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: 'rgba(37, 99, 235, 0.2)',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            color: '#93c5fd',
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '1.5rem',
            letterSpacing: '0.02em'
          }}>
            <Sparkles size={16} color="#60a5fa" />
            Introducing Opportunity Graph AI™
          </div>

          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
            fontWeight: 900,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            marginBottom: '1.25rem',
            color: '#ffffff'
          }}>
            Discover Your Potential.<br />
            <span style={{
              background: 'linear-gradient(90deg, #38bdf8 0%, #60a5fa 50%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Connect with Opportunity.
            </span>
          </h1>

          
          <p style={{
            fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
            color: '#cbd5e1',
            maxWidth: '780px',
            margin: '0 auto 2.25rem auto',
            lineHeight: 1.7
          }}>
            MentorMesh AI helps students discover career opportunities,
            connect with experienced mentors, build valuable skills,
            and turn their ideas into meaningful careers.
          </p>


          {/* Primary Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <Link
              to="/opportunities"
              className="btn btn-primary"
              style={{
                backgroundColor: 'var(--color-primary-600)',
                borderColor: 'var(--color-primary-600)',
                padding: '0.85rem 2rem',
                fontSize: '1rem',
                fontWeight: 700,
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 4px 18px rgba(37, 99, 235, 0.5)'
              }}
            >
              Find My Opportunities <ArrowRight size={18} />
            </Link>

            <Link
              to="/graph"
              className="btn btn-outline"
              style={{
                borderColor: 'rgba(255, 255, 255, 0.25)',
                color: '#ffffff',
                padding: '0.85rem 1.8rem',
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(255, 255, 255, 0.05)'
              }}
            >
              Explore the Platform
            </Link>
          </div>

          {/* Core Trust / Differentiator Badges */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            fontSize: '0.85rem',
            color: '#94a3b8'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCircle2 size={16} color="#38bdf8" /> 100% Explainable Matching
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={16} color="#38bdf8" /> No Opaque Blackbox Ranking
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Cpu size={16} color="#38bdf8" /> Works 100% Locally & Safely
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVE INTERACTIVE OPPORTUNITY GRAPH PREVIEW */}
      <section style={{ padding: '4rem 0', backgroundColor: '#f8fafc' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              The Core Differentiator
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary-900)', marginTop: '0.25rem' }}>
              How Opportunity Graph AI Works
            </h2>
            <p style={{ color: 'var(--color-gray-600)', maxWidth: '650px', margin: '0.5rem auto 0 auto' }}>
              Traditional job boards rely on keyword guessing. MentorMesh maps people, skills, proof-of-skill projects, mentors, and startups into a transparent relationship graph.
            </p>
          </div>

          {graphData && (
            <OpportunityGraphVisualizer graphData={graphData} />
          )}

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <Link
              to="/graph"
              className="btn btn-primary"
              style={{ padding: '0.65rem 1.5rem', fontSize: '0.9rem' }}
            >
              Open Full-Screen Interactive Graph Explorer <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. CORE USER GROUPS */}
      <section style={{ padding: '4rem 0', backgroundColor: 'var(--color-white)', borderTop: '1px solid var(--color-gray-200)' }}>
        <div className="container" style={{ maxWidth: '1140px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Who It Is Built For
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary-900)', marginTop: '0.25rem' }}>
              One Ecosystem. Transparent Connections for Everyone.
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}>
            {/* Students & Job Seekers */}
            <div style={{
              backgroundColor: 'var(--color-gray-50)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              border: '1px solid var(--color-gray-200)'
            }}>
              <div style={{
                width: '3rem',
                height: '3rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#eff6ff',
                color: '#2563eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                <GraduationCap size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
                Students & Job Seekers
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5, marginBottom: '1rem' }}>
                Discover roles matching your current skills, get instant skill-gap roadmaps, find alumni mentors, and connect with peer co-founders.
              </p>
              <Link to="/for-students" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary-600)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                Learn more <ArrowRight size={14} />
              </Link>
            </div>

            {/* Startups & Recruiters */}
            <div style={{
              backgroundColor: 'var(--color-gray-50)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              border: '1px solid var(--color-gray-200)'
            }}>
              <div style={{
                width: '3rem',
                height: '3rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#ecfdf5',
                color: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                <Briefcase size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
                Startups & Recruiters
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5, marginBottom: '1rem' }}>
                Publish jobs, internships, and collaboration requests. Review candidates with explainable match breakdowns based on demonstrated projects.
              </p>
              <Link to="/for-startups" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary-600)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                Learn more <ArrowRight size={14} />
              </Link>
            </div>

            {/* Mentors & Alumni */}
            <div style={{
              backgroundColor: 'var(--color-gray-50)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              border: '1px solid var(--color-gray-200)'
            }}>
              <div style={{
                width: '3rem',
                height: '3rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#f5f3ff',
                color: '#8b5cf6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                <Sparkles size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
                Mentors & Alumni
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5, marginBottom: '1rem' }}>
                Give back efficiently. Receive structured mentorship requests, review student draft messages, and schedule 1-on-1 mock interviews without spam.
              </p>
              <Link to="/for-mentors" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary-600)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                Learn more <ArrowRight size={14} />
              </Link>
            </div>

            {/* Colleges & Institutions */}
            <div style={{
              backgroundColor: 'var(--color-gray-50)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.75rem',
              border: '1px solid var(--color-gray-200)'
            }}>
              <div style={{
                width: '3rem',
                height: '3rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#fffbeb',
                color: '#f59e0b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                <Building2 size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
                Colleges & Career Cells
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5, marginBottom: '1rem' }}>
                Monitor aggregate student skill readiness, industry gap trends, and verified project completion rates with institutional data privacy.
              </p>
              <Link to="/for-colleges" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary-600)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                Learn more <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED OPPORTUNITIES */}
      {featuredOpps.length > 0 && (
        <section style={{ padding: '4rem 0', backgroundColor: '#f8fafc' }}>
          <div className="container" style={{ maxWidth: '1140px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
                  Live Verified Postings
                </span>
                <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                  Featured Opportunities
                </h2>
              </div>
              <Link to="/opportunities" className="btn btn-outline" style={{ fontSize: '0.875rem' }}>
                Explore All Opportunities <ArrowRight size={16} />
              </Link>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.5rem'
            }}>
              {featuredOpps.map(opp => (
                <OpportunityCard
                  key={opp.id}
                  opportunity={opp}
                  onSelect={() => window.location.href = `/opportunities`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 3-STEP ONBOARDING */}
      <section style={{ padding: '4rem 0', backgroundColor: 'var(--color-white)' }}>
        <div className="container" style={{ maxWidth: '980px', textAlign: 'center' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
            Simple 3-Step Flow
          </span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary-900)', marginTop: '0.25rem', marginBottom: '2.5rem' }}>
            How to Get Started in 2 Minutes
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{ textAlign: 'left', padding: '1.5rem', backgroundColor: 'var(--color-gray-50)', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-primary-600)', marginBottom: '0.5rem' }}>
                01
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                Declare Skills & Goals
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
                Select your current skills, preferred work format, target roles, and link proof-of-skill GitHub or demo projects.
              </p>
            </div>

            <div style={{ textAlign: 'left', padding: '1.5rem', backgroundColor: 'var(--color-gray-50)', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-primary-600)', marginBottom: '0.5rem' }}>
                02
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                Explore Opportunity Graph
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
                Receive explainable recommendations. See exactly which skills match, which skills are missing, and your personalized score breakdown.
              </p>
            </div>

            <div style={{ textAlign: 'left', padding: '1.5rem', backgroundColor: 'var(--color-gray-50)', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--color-primary-600)', marginBottom: '0.5rem' }}>
                03
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                Apply, Connect & Collaborate
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
                1-click apply to jobs, request guidance from verified alumni mentors, or join a startup team building high-impact products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION FOR COLLEGES & STARTUPS */}
      <section style={{
        background: 'linear-gradient(135deg, #0a192f 0%, #1b3a6b 100%)',
        color: '#ffffff',
        padding: '4.5rem 0',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '1rem', color: '#ffffff' }}>
            Empower Your Campus or Startup with Transparent Matching
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#cbd5e1', marginBottom: '2rem', lineHeight: 1.6 }}>
            Partner with MentorMesh AI to track student skill readiness, discover co-founders, and hire verified engineering talent.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/signup"
              className="btn btn-primary"
              style={{
                backgroundColor: 'var(--color-primary-600)',
                borderColor: 'var(--color-primary-600)',
                padding: '0.75rem 1.8rem',
                fontSize: '0.95rem',
                fontWeight: 700
              }}
            >
              Sign Up Free Today
            </Link>
            <Link
              to="/contact"
              className="btn btn-outline"
              style={{
                borderColor: 'rgba(255, 255, 255, 0.3)',
                color: '#ffffff',
                padding: '0.75rem 1.8rem',
                fontSize: '0.95rem',
                backgroundColor: 'rgba(255, 255, 255, 0.05)'
              }}
            >
              Contact Institutional Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
