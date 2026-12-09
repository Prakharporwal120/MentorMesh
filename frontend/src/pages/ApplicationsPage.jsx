import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Building2, CheckCircle2, Clock, XCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ApplicationsPage() {
  const { user, isAuthenticated } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadApplications = async () => {
    try {
      setLoading(true);
      const data = await api.opportunities.getMyApplications();
      setApplications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadApplications();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const handleWithdraw = async (appId) => {
    if (!confirm("Are you sure you want to withdraw this application?")) return;
    try {
      await api.opportunities.withdrawApplication(appId);
      setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: 'withdrawn' } : a));
    } catch (err) {
      alert("Failed to withdraw application: " + err.message);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'shortlisted': return { bg: '#dcfce7', color: '#15803d', label: 'Shortlisted for Interview' };
      case 'accepted': return { bg: '#bbf7d0', color: '#166534', label: 'Offer Extended' };
      case 'rejected': return { bg: '#fee2e2', color: '#b91c1c', label: 'Not Selected' };
      case 'withdrawn': return { bg: '#f1f5f9', color: '#64748b', label: 'Withdrawn' };
      case 'under_review': return { bg: '#fef3c7', color: '#b45309', label: 'Under Review' };
      default: return { bg: '#eff6ff', color: '#1d4ed8', label: 'Application Submitted' };
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3rem 0 5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
            Application Tracking
          </span>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)', marginTop: '0.2rem' }}>
            My Submitted Applications
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', marginTop: '0.35rem' }}>
            Track the status of your applications, interview shortlists, and feedback from hiring startups.
          </p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
            <div style={{ fontSize: '1.1rem', color: 'var(--color-gray-500)', fontWeight: 600 }}>
              Loading Applications...
            </div>
          </div>
        ) : applications.length === 0 ? (
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px dashed var(--color-gray-300)',
            padding: '4rem 2rem',
            textAlign: 'center'
          }}>
            <Briefcase size={40} color="var(--color-gray-400)" style={{ margin: '0 auto 1rem auto' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary-900)' }}>
              No Applications Submitted Yet
            </h3>
            <p style={{ color: 'var(--color-gray-500)', maxWidth: '440px', margin: '0.5rem auto 1.5rem auto', fontSize: '0.9rem' }}>
              Explore high-match opportunities tailored to your skill set and submit your first application.
            </p>
            <Link to="/opportunities" className="btn btn-primary">
              Explore Opportunities <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {applications.map(app => {
              const badge = getStatusBadge(app.status);
              return (
                <div
                  key={app.id}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--color-gray-200)',
                    padding: '1.75rem',
                    boxShadow: 'var(--shadow-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <div>
                      <span style={{
                        display: 'inline-block',
                        backgroundColor: badge.bg,
                        color: badge.color,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        marginBottom: '0.4rem',
                        textTransform: 'uppercase'
                      }}>
                        {badge.label}
                      </span>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                        {app.opportunity?.title || 'Opportunity'}
                      </h3>
                      <div style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)', fontWeight: 600 }}>
                        {app.opportunity?.organization_name} • {app.opportunity?.location} ({app.opportunity?.work_mode})
                      </div>
                    </div>

                    {app.status !== 'withdrawn' && app.status !== 'accepted' && (
                      <button
                        type="button"
                        onClick={() => handleWithdraw(app.id)}
                        className="btn btn-outline"
                        style={{ fontSize: '0.78rem', padding: '0.35rem 0.75rem', color: '#b91c1c', borderColor: '#fca5a5' }}
                      >
                        Withdraw Application
                      </button>
                    )}
                  </div>

                  {app.cover_note && (
                    <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', color: 'var(--color-gray-700)' }}>
                      <strong>Cover Note:</strong> {app.cover_note}
                    </div>
                  )}

                  {app.feedback && (
                    <div style={{ backgroundColor: '#eff6ff', padding: '1rem', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', color: '#1e40af' }}>
                      <strong>Recruiter Feedback:</strong> {app.feedback}
                    </div>
                  )}

                  <div style={{ fontSize: '0.78rem', color: 'var(--color-gray-400)', borderTop: '1px solid var(--color-gray-100)', paddingTop: '0.75rem' }}>
                    Applied on: {new Date(app.created_at).toLocaleDateString()}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
