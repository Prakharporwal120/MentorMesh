import React from 'react';
import { Link } from 'react-router-dom';
import { Network, ArrowRight, CheckCircle2, UserCheck, ShieldCheck, Sparkles, Rocket } from 'lucide-react';

export default function HowItWorksPage() {
  const steps = [
    {
      num: "01",
      title: "Profile & Proof-of-Skill Onboarding",
      desc: "Rather than relying on unverified resume claims, users declare their concrete technical skills, career targets, and link GitHub repositories or live portfolio projects.",
      highlight: "Verified Portfolio Proof"
    },
    {
      num: "02",
      title: "Opportunity Graph Multi-Signal Matching",
      desc: "Our explainable engine evaluates 6 distinct signals: Required Skill Overlap (40%), Career Goal Alignment (20%), Project Evidence Relevance (15%), Industry Alignment (10%), Work-Mode Preference (10%), and Availability Readiness (5%).",
      highlight: "100% Explainable 0-100% Score"
    },
    {
      num: "03",
      title: "Actionable Skill-Gap Identification",
      desc: "When viewing any opportunity or target job role, you see immediately which skills you already have, which you partially match, and which you need to learn. A personalized roadmap is created with 1-click.",
      highlight: "Zero Guesswork Roadmapping"
    },
    {
      num: "04",
      title: "Direct Connection, Mentorship & Collaboration",
      desc: "Apply directly to startup opportunities with your verified profile, connect with experienced alumni mentors using tailored introduction drafts, or recruit co-founders for your own venture.",
      highlight: "Transparent 1-Click Action"
    }
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3.5rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
            System Architecture
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-primary-900)', marginTop: '0.35rem' }}>
            How MentorMesh AI Works
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '620px', margin: '0.75rem auto 0 auto' }}>
            An explainable, deterministic intelligence engine designed to eliminate noise and connect genuine capability with real opportunity.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {steps.map((s, idx) => (
            <div key={idx} style={{
              backgroundColor: 'var(--color-white)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-gray-200)',
              padding: '2rem',
              display: 'flex',
              gap: '2rem',
              alignItems: 'flex-start',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{
                fontSize: '2.2rem',
                fontWeight: 900,
                color: 'var(--color-primary-600)',
                lineHeight: 1,
                minWidth: '55px'
              }}>
                {s.num}
              </div>
              <div style={{ flex: 1 }}>
                <span style={{
                  display: 'inline-block',
                  backgroundColor: '#eff6ff',
                  color: '#2563eb',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '0.2rem 0.6rem',
                  borderRadius: 'var(--radius-full)',
                  marginBottom: '0.4rem',
                  textTransform: 'uppercase'
                }}>
                  {s.highlight}
                </span>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: '0.925rem', color: 'var(--color-gray-600)', lineHeight: 1.6 }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/opportunities" className="btn btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem', fontWeight: 700 }}>
            Explore Live Opportunities Now <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
