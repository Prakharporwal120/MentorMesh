import React, { useState, useEffect } from 'react';
import { Check, Sparkles, Building2, ShieldAlert, ArrowRight, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function PricingPage() {
  const { user, refreshUser } = useAuth();
  const [currentTier, setCurrentTier] = useState('free');
  const [switching, setSwitching] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (user?.subscription_tier) {
      setCurrentTier(user.subscription_tier);
    }
  }, [user]);

  const handleDemoSwitch = async (tier) => {
    if (!user) {
      alert("Please log in first to activate demo tiers!");
      return;
    }
    try {
      setSwitching(true);
      const res = await api.subscriptions.switchDemo(tier);
      setCurrentTier(tier);
      await refreshUser();
      setFeedback(res.message);
      setTimeout(() => setFeedback(null), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setSwitching(false);
    }
  };

  const plans = [
    {
      id: 'free',
      name: 'Free / Community',
      target: 'Students, Fresh Graduates & Early Career',
      price: '₹0',
      period: 'forever free',
      description: 'Foundational talent discovery, profile building, and mentor access.',
      features: [
        'Complete candidate profile & proof-of-skill portfolio',
        'Explore all published opportunities (Jobs & Internships)',
        'Explainable Opportunity Match scoring',
        'Unlimited bookmarks and application tracking',
        'Direct mentorship requests (1-on-1)',
        'Basic Skill-Gap analysis & learning roadmaps'
      ],
      ctaText: 'Current Plan',
      isPopular: false
    },
    {
      id: 'pro',
      name: 'Startup / Recruiter Pro',
      target: 'Founders, Hiring Teams & Boutiques',
      price: '₹1,499',
      period: '/ month (Proposed)',
      description: 'Advanced talent sourcing, applicant pipeline management, and candidate matching.',
      features: [
        'All Community features included',
        'Post unlimited opportunity listings',
        'Applicant pipeline manager (Shortlist, Reject, Feedback)',
        'Granular candidate search & filtering',
        'Access to full Idea-to-Startup Validation Lab',
        'Priority applicant matching score breakdown',
        'Teammate & co-founder recruitment management'
      ],
      ctaText: 'Activate Pro (Demo)',
      isPopular: true
    },
    {
      id: 'institutional',
      name: 'College / Institutional',
      target: 'University Career Centers & Placement Cells',
      price: 'Custom',
      period: 'annual agreement',
      description: 'Comprehensive skill analytics, student distribution, and institutional reporting.',
      features: [
        'All Pro capabilities across university faculty',
        'Dedicated College Placement Analytics Dashboard',
        'Student skill-readiness tracking & trends',
        'Industry demand vs curriculum gap analysis',
        'Isolated institutional student directory',
        'Aggregated placement data export (CSV/PDF)',
        'Dedicated onboarding and training support'
      ],
      ctaText: 'Activate Institutional (Demo)',
      isPopular: false
    }
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3.5rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '1100px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Transparent Business Model
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--color-primary-900)', marginTop: '0.35rem' }}>
            Simple, Transparent Pricing Plans
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', margin: '0.75rem auto 0 auto' }}>
            Freemium model for individuals with value-driven subscriptions for hiring startups and educational institutions.
          </p>

          {feedback && (
            <div style={{
              marginTop: '1rem',
              display: 'inline-block',
              backgroundColor: '#dcfce7',
              color: '#15803d',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.85rem',
              fontWeight: 600
            }}>
              ✓ {feedback}
            </div>
          )}
        </div>

        {/* Demo Mode Notice Banner */}
        <div style={{
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: 'var(--radius-md)',
          padding: '1rem 1.25rem',
          marginBottom: '2.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.875rem',
          color: '#1e3a8a'
        }}>
          <ShieldAlert size={20} color="#2563eb" />
          <div>
            <strong>Demo Evaluation Mode:</strong> You can click any plan button below to instantly toggle your account's subscription tier for evaluation without payment credentials. In production, this connects to Stripe or Razorpay.
          </div>
        </div>

        {/* Plans Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '2rem'
        }}>
          {plans.map((p) => {
            const isCurrent = currentTier === p.id;
            return (
              <div
                key={p.id}
                style={{
                  backgroundColor: 'var(--color-white)',
                  borderRadius: 'var(--radius-lg)',
                  border: p.isPopular ? '2px solid var(--color-primary-600)' : '1px solid var(--color-gray-200)',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: p.isPopular ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                  position: 'relative'
                }}
              >
                {p.isPopular && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: 'var(--color-primary-600)',
                    color: '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    padding: '0.25rem 0.75rem',
                    borderRadius: 'var(--radius-full)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase'
                  }}>
                    Most Popular for Startups
                  </div>
                )}

                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>
                    {p.target}
                  </div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-primary-900)', marginTop: '0.25rem' }}>
                    {p.name}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', margin: '1rem 0 0.5rem 0' }}>
                    <span style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>
                      {p.price}
                    </span>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-gray-500)' }}>
                      {p.period}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                    {p.description}
                  </p>

                  <div style={{ borderTop: '1px solid var(--color-gray-100)', paddingTop: '1.25rem', marginBottom: '2rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-gray-400)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                      Included Capabilities:
                    </div>
                    {p.features.map((f, fIdx) => (
                      <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-gray-700)', marginBottom: '0.65rem' }}>
                        <Check size={16} color="#16a34a" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDemoSwitch(p.id)}
                  disabled={switching || isCurrent}
                  className={`btn ${p.isPopular ? 'btn-primary' : 'btn-outline'}`}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    fontWeight: 700,
                    opacity: isCurrent ? 0.8 : 1,
                    backgroundColor: isCurrent ? '#16a34a' : undefined,
                    borderColor: isCurrent ? '#16a34a' : undefined,
                    color: isCurrent ? '#ffffff' : undefined
                  }}
                >
                  {isCurrent ? '✓ Active Plan' : p.ctaText}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
