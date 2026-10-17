import React, { useState, useEffect } from 'react';
import { Building2, Plus, Users, CheckCircle2, XCircle, Clock, Sparkles, X, Send } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ScoreMeter from '../components/ScoreMeter';

export default function RecruiterDashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [opportunities, setOpportunities] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  // Post Listing Modal
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [postForm, setPostForm] = useState({
    title: '',
    organization_name: user?.company || 'CloudScale AI',
    opportunity_type: 'full_time',
    description: '',
    required_skills: '',
    preferred_experience: '1-3 years',
    location: 'Remote',
    work_mode: 'remote',
    compensation: 'Competitive',
    deadline: 'Rolling',
    is_featured: false
  });
  const [posting, setPosting] = useState(false);

  // Status Update Modal
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [targetStatus, setTargetStatus] = useState('shortlisted');
  const [feedbackNote, setFeedbackNote] = useState('');
  const [updating, setUpdating] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [analyticsData, oppsData, appsData] = await Promise.all([
        api.recruiter.getAnalytics(),
        api.recruiter.getOpportunities(),
        api.recruiter.getApplicants()
      ]);
      setAnalytics(analyticsData);
      setOpportunities(oppsData);
      setApplicants(appsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const handleCreateOpportunity = async (e) => {
    e.preventDefault();
    try {
      setPosting(true);
      const res = await api.opportunities.create(postForm);
      setOpportunities(prev => [res, ...prev]);
      setPostModalOpen(false);
      setPostForm({
        title: '',
        organization_name: user?.company || 'CloudScale AI',
        opportunity_type: 'full_time',
        description: '',
        required_skills: '',
        preferred_experience: '1-3 years',
        location: 'Remote',
        work_mode: 'remote',
        compensation: 'Competitive',
        deadline: 'Rolling',
        is_featured: false
      });
      loadData();
    } catch (err) {
      alert("Failed to create listing: " + err.message);
    } finally {
      setPosting(false);
    }
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    if (!selectedApp) return;
    try {
      setUpdating(true);
      await api.recruiter.updateApplicantStatus(selectedApp.id, {
        status: targetStatus,
        feedback: feedbackNote
      });
      setApplicants(prev => prev.map(a => a.id === selectedApp.id ? { ...a, status: targetStatus, feedback: feedbackNote } : a));
      setStatusModalOpen(false);
      setSelectedApp(null);
      setFeedbackNote('');
      loadData();
    } catch (err) {
      alert("Failed to update status: " + err.message);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3rem 0 5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '1180px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#eff6ff', color: '#2563eb', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-full)', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              <Building2 size={16} /> Recruiter & Hiring Pipeline
            </div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>
              Candidate Pipeline Dashboard
            </h1>
            <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', marginTop: '0.35rem' }}>
              Manage published opportunity listings, review applicants with explainable match scoring, and advance candidates through interview stages.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPostModalOpen(true)}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem', fontWeight: 700 }}
          >
            <Plus size={16} /> Post New Opportunity
          </button>
        </div>

        {/* Analytics Highlights */}
        {analytics && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.5rem'
          }}>
            <div style={{ backgroundColor: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>Active Listings</div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-primary-900)', marginTop: '0.25rem' }}>
                {analytics.active_listings}
              </div>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>Total Applicants</div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#2563eb', marginTop: '0.25rem' }}>
                {analytics.total_applicants}
              </div>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>Shortlisted</div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#16a34a', marginTop: '0.25rem' }}>
                {analytics.shortlisted_count}
              </div>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>Offers Extended</div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#7c3aed', marginTop: '0.25rem' }}>
                {analytics.hired_count}
              </div>
            </div>
          </div>
        )}

        {/* Applicant Queue */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-gray-200)',
          padding: '2rem',
          boxShadow: 'var(--shadow-sm)',
          marginBottom: '2.5rem'
        }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '1.25rem' }}>
            Applicant Review Queue
          </h2>

          {applicants.length === 0 ? (
            <p style={{ color: 'var(--color-gray-500)', fontSize: '0.9rem' }}>No candidate applications in your review queue yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {applicants.map(app => (
                <div
                  key={app.id}
                  style={{
                    backgroundColor: '#f8fafc',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-gray-200)',
                    padding: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    {app.match_score && (
                      <ScoreMeter score={app.match_score} size={54} strokeWidth={5} />
                    )}
                    <div>
                      <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                        {app.applicant?.full_name}
                      </h4>
                      <div style={{ fontSize: '0.85rem', color: 'var(--color-gray-600)' }}>
                        Applied for: <strong>{app.opportunity?.title}</strong>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-primary-700)', marginTop: '0.2rem' }}>
                        Skills: {app.applicant?.skills || 'Declared in profile'}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: app.status === 'shortlisted' ? '#dcfce7' : '#eff6ff',
                      color: app.status === 'shortlisted' ? '#15803d' : '#1d4ed8',
                      textTransform: 'uppercase'
                    }}>
                      {app.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedApp(app);
                        setTargetStatus('shortlisted');
                        setStatusModalOpen(true);
                      }}
                      className="btn btn-outline"
                      style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                    >
                      Update Status
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Post Opportunity Modal */}
        {postModalOpen && (
          <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.7)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 1100
          }}>
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              maxWidth: '620px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '2rem',
              boxShadow: 'var(--shadow-xl)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                  Publish New Opportunity
                </h3>
                <button onClick={() => setPostModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={20} color="var(--color-gray-400)" />
                </button>
              </div>

              <form onSubmit={handleCreateOpportunity} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Opportunity Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senior Full-Stack Engineer"
                    value={postForm.title}
                    onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Opportunity Type</label>
                    <select
                      value={postForm.opportunity_type}
                      onChange={(e) => setPostForm({ ...postForm, opportunity_type: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', backgroundColor: '#ffffff' }}
                    >
                      <option value="full_time">Full-Time Job</option>
                      <option value="internship">Internship</option>
                      <option value="startup_collab">Startup Collaboration</option>
                      <option value="freelance">Freelance Contract</option>
                      <option value="hackathon">Hackathon</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Work Mode</label>
                    <select
                      value={postForm.work_mode}
                      onChange={(e) => setPostForm({ ...postForm, work_mode: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', backgroundColor: '#ffffff' }}
                    >
                      <option value="remote">Remote</option>
                      <option value="hybrid">Hybrid</option>
                      <option value="onsite">Onsite</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Job Description *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe role responsibilities, team mission, and expectations..."
                    value={postForm.description}
                    onChange={(e) => setPostForm({ ...postForm, description: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', fontFamily: 'inherit' }}
                  ></textarea>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Required Skills (Comma-Separated) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. React, Python, FastAPI, Docker, SQL"
                    value={postForm.required_skills}
                    onChange={(e) => setPostForm({ ...postForm, required_skills: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Compensation</label>
                    <input
                      type="text"
                      placeholder="e.g. ₹15-20 LPA / $90k-$120k"
                      value={postForm.compensation}
                      onChange={(e) => setPostForm({ ...postForm, compensation: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Deadline</label>
                    <input
                      type="text"
                      placeholder="e.g. Dec 31, 2026"
                      value={postForm.deadline}
                      onChange={(e) => setPostForm({ ...postForm, deadline: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                  <button type="button" onClick={() => setPostModalOpen(false)} className="btn btn-outline">Cancel</button>
                  <button type="submit" disabled={posting} className="btn btn-primary">
                    {posting ? 'Publishing...' : 'Publish Listing'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Update Status Modal */}
        {statusModalOpen && selectedApp && (
          <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.7)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 1100
          }}>
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              maxWidth: '500px',
              width: '100%',
              padding: '2rem',
              boxShadow: 'var(--shadow-xl)'
            }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '1rem' }}>
                Update Candidate Status
              </h3>
              <div style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)', marginBottom: '1.25rem' }}>
                Candidate: <strong>{selectedApp.applicant?.full_name}</strong>
              </div>

              <form onSubmit={handleStatusUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Decision Status</label>
                  <select
                    value={targetStatus}
                    onChange={(e) => setTargetStatus(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', backgroundColor: '#ffffff' }}
                  >
                    <option value="shortlisted">Shortlist for Interview</option>
                    <option value="accepted">Extend Offer / Accept</option>
                    <option value="rejected">Not Selected / Decline</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Feedback Note (Sent to Candidate)</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Impressive GitHub repository! We would love to schedule a 30-min screen..."
                    value={feedbackNote}
                    onChange={(e) => setFeedbackNote(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', fontFamily: 'inherit' }}
                  ></textarea>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setStatusModalOpen(false)} className="btn btn-outline">Cancel</button>
                  <button type="submit" disabled={updating} className="btn btn-primary">
                    {updating ? 'Saving...' : 'Confirm Update'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
