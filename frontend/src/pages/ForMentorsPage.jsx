import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Users, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ForMentorsPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3.5rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#f5f3ff', color: '#7c3aed', padding: '0.35rem 0.85rem', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem' }}>
            <Sparkles size={16} /> For Mentors & Alumni
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>
            High-Impact Mentorship Without Spam or Overhead
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', margin: '0.75rem auto 0 auto', fontSize: '1.05rem' }}>
            Help ambitious students break into top technology, engineering, and product roles with controlled, structured 1-on-1 requests.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              🛡️ Zero Inbound Spam
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Strict duplicate protection and structured inquiry topics ensure you only receive thoughtful, relevant requests.
            </p>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              📅 Seamless Scheduling
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Accept requests with 1-click and attach Google Meet or Zoom instructions directly into the response note.
            </p>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              🌟 Give Back to Your Alma Mater
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Empower first-generation students with resume reviews, system design mock interviews, and career guidance.
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/signup" className="btn btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem', fontWeight: 700 }}>
            Join as an Alumni Mentor <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
