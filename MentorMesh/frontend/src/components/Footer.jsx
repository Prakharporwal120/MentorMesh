import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Heart, Compass, Briefcase, GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--color-primary-900)',
      color: 'var(--color-gray-400)',
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      padding: '3.5rem 0 2rem',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2.5rem'
        }}>
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1rem' }}>
              <div style={{
                width: '2.25rem',
                height: '2.25rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--color-primary-600)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Compass size={20} color="#ffffff" />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-white)' }}>
                MentorMesh <span style={{ color: '#38bdf8' }}>AI</span>
              </span>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1rem', color: 'var(--color-gray-300)' }}>
              <strong>Discover Your Potential. Connect with Opportunity.</strong>
              <br />
              Connecting students, professionals, startup founders, mentors, recruiters, and educational institutions through transparent, explainable skill-based matching.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: '#4ade80' }}>
              <ShieldCheck size={14} /> Opportunity Graph AI™ Engine Active & Verified
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 style={{ color: 'var(--color-white)', fontSize: '0.9375rem', fontWeight: 700, marginBottom: '1rem' }}>
              Platform Modules
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem', fontSize: '0.875rem' }}>
              <li><Link to="/opportunities" style={{ color: 'var(--color-gray-300)' }}>Opportunity Discovery</Link></li>
              <li><Link to="/graph" style={{ color: 'var(--color-gray-300)' }}>Opportunity Graph AI™</Link></li>
              <li><Link to="/skill-gap" style={{ color: 'var(--color-gray-300)' }}>Skill-Gap Analyzer</Link></li>
              <li><Link to="/teammates" style={{ color: 'var(--color-gray-300)' }}>Co-Founder Finder</Link></li>
              <li><Link to="/startup-lab" style={{ color: 'var(--color-gray-300)' }}>Idea-to-Startup Lab</Link></li>
              <li><Link to="/directory" style={{ color: 'var(--color-gray-300)' }}>Alumni & Mentorship Network</Link></li>
            </ul>
          </div>

          {/* Solutions & Audience */}
          <div>
            <h4 style={{ color: 'var(--color-white)', fontSize: '0.9375rem', fontWeight: 700, marginBottom: '1rem' }}>
              Solutions
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem', fontSize: '0.875rem' }}>
              <li><Link to="/for-students" style={{ color: 'var(--color-gray-300)' }}>For Students & Talent</Link></li>
              <li><Link to="/for-startups" style={{ color: 'var(--color-gray-300)' }}>For Startups & Hiring Teams</Link></li>
              <li><Link to="/for-mentors" style={{ color: 'var(--color-gray-300)' }}>For Alumni & Mentors</Link></li>
              <li><Link to="/for-colleges" style={{ color: 'var(--color-gray-300)' }}>For Colleges & Institutions</Link></li>
              <li><Link to="/pricing" style={{ color: 'var(--color-gray-300)' }}>Business Model & Pricing</Link></li>
              <li><Link to="/privacy" style={{ color: 'var(--color-gray-300)' }}>Privacy & Terms</Link></li>
            </ul>
          </div>

          {/* Demo Ecosystem Logins */}
          <div>
            <h4 style={{ color: 'var(--color-white)', fontSize: '0.9375rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              Demo Ecosystem Access
            </h4>
            <p style={{ fontSize: '0.8125rem', lineHeight: 1.5, color: 'var(--color-gray-300)', marginBottom: '0.75rem' }}>
              All profiles, startups, and listings are interconnected synthetic demo records. Password: <code style={{ color: '#67e8f9' }}>demo123</code>
            </p>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-300)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <div><strong style={{ color: '#93c5fd' }}>Student:</strong> alex.chen@mentormesh.edu</div>
              <div><strong style={{ color: '#fde047' }}>Founder:</strong> sarah.founder@mentormesh.edu</div>
              <div><strong style={{ color: '#c4b5fd' }}>Mentor:</strong> elena.mentor@mentormesh.edu</div>
              <div><strong style={{ color: '#86efac' }}>Recruiter:</strong> recruiter@mentormesh.edu</div>
              <div><strong style={{ color: '#7dd3fc' }}>College:</strong> dean.sharma@mentormesh.edu</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.8125rem'
        }}>
          <div>
            &copy; {new Date().getFullYear()} MentorMesh AI. All rights reserved. Integrating AlumniLink AI.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link to="/privacy" style={{ color: 'var(--color-gray-400)' }}>Privacy Policy</Link>
            <Link to="/terms" style={{ color: 'var(--color-gray-400)' }}>Terms of Service</Link>
            <Link to="/contact" style={{ color: 'var(--color-gray-400)' }}>Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
