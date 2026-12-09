import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Award, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ForCollegesPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3.5rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#fffbeb', color: '#b45309', padding: '0.35rem 0.85rem', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem' }}>
            <Building2 size={16} /> For Universities & Placement Cells
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>
            Real-Time Student Skill Readiness Analytics
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', margin: '0.75rem auto 0 auto', fontSize: '1.05rem' }}>
            Understand curriculum-to-industry gaps, track verified portfolio completion rates, and elevate institutional placement outcomes.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              📊 Skill Distribution & Trends
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Track the exact technical competencies across student cohorts and see which skills employers are actively requesting.
            </p>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              🔒 Institutional Data Isolation
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Enterprise privacy guarantees ensure your university student records and placement statistics remain secure and isolated.
            </p>
          </div>

          <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              📈 Automated Accreditation Reporting
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
              Export 1-click aggregate summaries on student project engagement, internship rates, and industry alignment.
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/contact" className="btn btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem', fontWeight: 700 }}>
            Request Campus Partnership Demo <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
