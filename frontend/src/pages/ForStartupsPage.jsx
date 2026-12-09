import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Briefcase, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ForStartupsPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3.5rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#ecfdf5', color: '#059669', padding: '0.35rem 0.85rem', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem' }}>
            <Rocket size={16} /> For Startups & Recruiters
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>
            Hire Verified Builders. Validate Startup Ideas.
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', margin: '0.75rem auto 0 auto', fontSize: '1.05rem' }}>
            Cut recruitment overhead with explainable skill matching, discover technical co-founders, and use the Idea-to-Startup Validation Lab to test early hypotheses.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              ⚡ Explainable Applicant Screening
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Review applicants ranked by objective skill overlap and practical GitHub evidence, not keywords or resume fluff.
            </p>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              🧪 Idea-to-Startup Validation Lab
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Formulate problem-solution hypotheses, customer interview questions, MVP feature matrices, and 30-day execution sprints.
            </p>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              👥 Teammate & Co-Founder Matching
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Post open collaboration requests and receive applications from peers with complementary skills ready to build.
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/signup" className="btn btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem', fontWeight: 700 }}>
            Post Opportunities & Hire Talent <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
