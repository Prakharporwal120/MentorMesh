import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Sparkles, CheckCircle2, ArrowRight, BookOpen, Users, Rocket } from 'lucide-react';

export default function ForStudentsPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3.5rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#eff6ff', color: '#2563eb', padding: '0.35rem 0.85rem', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem' }}>
            <GraduationCap size={16} /> For Students & Job Seekers
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>
            Turn Your Skills Into Verified Career Opportunities
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', margin: '0.75rem auto 0 auto', fontSize: '1.05rem' }}>
            No more sending hundreds of unread resumes into black holes. Get transparent matches, identify skill gaps, and connect directly with alumni mentors.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              🎯 Explainable Matching
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              See your 0-100% match score with detailed reasons, highlighting which required skills you already have and which you need to learn.
            </p>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              🗺️ Personalized Roadmaps
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Analyze any dream job requirement and generate an actionable checklist of learning milestones, estimated practice hours, and demo project ideas.
            </p>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              🤝 Alumni Mentors & Teammates
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Generate tailored outreach drafts to alumni in your industry and find student co-founders to build hackathon or startup projects together.
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/signup" className="btn btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem', fontWeight: 700 }}>
            Create Your Free Student Profile <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
