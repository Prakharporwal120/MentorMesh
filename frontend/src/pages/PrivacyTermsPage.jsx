import React from 'react';
import { ShieldCheck, Lock, AlertCircle, FileText } from 'lucide-react';

export default function PrivacyTermsPage({ mode = "privacy" }) {
  const isPrivacy = mode === "privacy";

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3.5rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '840px' }}>
        {/* Legal Review Disclaimer Alert */}
        <div style={{
          backgroundColor: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: 'var(--radius-md)',
          padding: '1rem 1.25rem',
          marginBottom: '2rem',
          display: 'flex',
          gap: '0.75rem',
          fontSize: '0.85rem',
          color: '#92400e'
        }}>
          <AlertCircle size={20} color="#b45309" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Legal Notice:</strong> This document represents a structural policy template designed for startup architecture review. It must be customized and formally reviewed by licensed legal counsel before production commercial deployment.
          </div>
        </div>

        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-gray-200)',
          padding: '2.5rem',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--color-primary-600)' }}>
            {isPrivacy ? <ShieldCheck size={24} /> : <FileText size={24} />}
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase' }}>
              Legal Documentation
            </span>
          </div>

          <h1 style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--color-primary-900)', marginBottom: '1.5rem' }}>
            {isPrivacy ? 'Privacy & Data Governance Policy' : 'Terms of Service & Collaboration Guidelines'}
          </h1>

          <div style={{ fontSize: '0.925rem', color: 'var(--color-gray-700)', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {isPrivacy ? (
              <>
                <section>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                    1. Zero Bias & Non-Discrimination Commitment
                  </h3>
                  <p>
                    MentorMesh AI matches candidates strictly on demonstrated technical and operational competencies, project portfolio evidence, declared career targets, and work format preferences. Under no circumstances are protected demographic characteristics (including race, gender, religion, age, or disability) utilized in recommendation algorithms or candidate ranking.
                  </p>
                </section>

                <section>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                    2. User Data Ownership & Visibility Controls
                  </h3>
                  <p>
                    Users maintain complete ownership over their profiles and proof-of-skill records. A user can toggle their profile visibility between public and private at any time. When set to private, contact details and portfolio items are invisible to public search and third-party scrapers.
                  </p>
                </section>

                <section>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                    3. Institutional Data Isolation
                  </h3>
                  <p>
                    University and college placement records are segregated at the database schema layer. Aggregate student skill readiness statistics are generated without exposing individual unverified student records to unauthorized parties.
                  </p>
                </section>
              </>
            ) : (
              <>
                <section>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                    1. Platform Purpose & Experimental Disclaimer
                  </h3>
                  <p>
                    MentorMesh AI provides recommendation and relationship intelligence heuristics. Match scores (0–100%) represent algorithmic compatibility estimates based on available profile signals; they do not constitute guarantees of employment, co-founder success, or academic certification.
                  </p>
                </section>

                <section>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                    2. Authentic Representation
                  </h3>
                  <p>
                    Users agree to provide truthful representations of skills and project contributions. The platform reserves the right to moderate or remove accounts engaging in fraudulent credentials, automated scraping, or spamming alumni mentors.
                  </p>
                </section>

                <section>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                    3. Intellectual Property in Startup Lab & Teammates
                  </h3>
                  <p>
                    Startup ideas submitted to the Idea-to-Startup Validation Lab remain the exclusive property of the creator. Connecting with teammates or co-founders does not automatically establish legally binding partnerships until formalized in independent legal agreements.
                  </p>
                </section>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
