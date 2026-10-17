import React, { useState, useEffect } from 'react';
import { Users, Rocket, Plus, CheckCircle2, MessageSquare, Clock, MapPin, X, Send } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function TeammateFinderPage() {
  const { user, isAuthenticated } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stageFilter, setStageFilter] = useState('all');

  // Modals
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Form states
  const [postForm, setPostForm] = useState({
    title: '',
    problem_statement: '',
    proposed_solution: '',
    stage: 'idea',
    required_skills: '',
    roles_needed: '',
    commitment_hours: '10-15 hrs/week',
    work_mode: 'remote'
  });
  const [joinForm, setJoinForm] = useState({
    proposed_role: '',
    message: ''
  });
  const [actionLoading, setActionLoading] = useState(false);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await api.teammates.getProjects({ stage: stageFilter });
      setProjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, [stageFilter]);

  const handlePostProject = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert("Please log in to post collaboration projects!");
      return;
    }
    try {
      setActionLoading(true);
      const res = await api.teammates.createProject(postForm);
      setProjects(prev => [res, ...prev]);
      setPostModalOpen(false);
      setPostForm({
        title: '',
        problem_statement: '',
        proposed_solution: '',
        stage: 'idea',
        required_skills: '',
        roles_needed: '',
        commitment_hours: '10-15 hrs/week',
        work_mode: 'remote'
      });
    } catch (err) {
      alert(err.message || "Failed to create project");
    } finally {
      setActionLoading(false);
    }
  };

  const handleJoinRequest = async (e) => {
    e.preventDefault();
    if (!selectedProject) return;
    if (!isAuthenticated) {
      alert("Please log in to apply to teams!");
      return;
    }
    try {
      setActionLoading(true);
      await api.teammates.requestJoin(selectedProject.id, joinForm);
      alert("Join request submitted successfully to the founder!");
      setJoinModalOpen(false);
      setJoinForm({ proposed_role: '', message: '' });
    } catch (err) {
      alert(err.message || "Failed to submit request");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3rem 0 5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '1100px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
              Startup & Hackathon Collaboration
            </span>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)', marginTop: '0.2rem' }}>
              Teammate & Co-Founder Finder
            </h1>
            <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', marginTop: '0.35rem' }}>
              Connect with fellow developers, designers, and domain experts to build early-stage ventures and hackathon prototypes.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPostModalOpen(true)}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem', fontWeight: 700 }}
          >
            <Plus size={16} /> Post Collaboration Project
          </button>
        </div>

        {/* Filter Chips */}
        <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'idea', label: 'Idea Stage' },
            { id: 'prototype', label: 'Prototype' },
            { id: 'mvp', label: 'MVP Stage' }
          ].map(s => (
            <button
              key={s.id}
              onClick={() => setStageFilter(s.id)}
              style={{
                backgroundColor: stageFilter === s.id ? 'var(--color-primary-800)' : '#ffffff',
                color: stageFilter === s.id ? '#ffffff' : 'var(--color-gray-700)',
                border: '1px solid',
                borderColor: stageFilter === s.id ? 'var(--color-primary-800)' : 'var(--color-gray-300)',
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
            <div style={{ fontSize: '1.1rem', color: 'var(--color-gray-500)', fontWeight: 600 }}>
              Finding Open Collaboration Projects...
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px dashed var(--color-gray-300)',
            padding: '4rem 2rem',
            textAlign: 'center'
          }}>
            <Users size={40} color="var(--color-gray-400)" style={{ margin: '0 auto 1rem auto' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary-900)' }}>
              No Open Collaboration Projects Yet
            </h3>
            <p style={{ color: 'var(--color-gray-500)', maxWidth: '440px', margin: '0.5rem auto 1.5rem auto', fontSize: '0.9rem' }}>
              Be the first founder to post a startup idea and find complementary engineering and product teammates!
            </p>
            <button onClick={() => setPostModalOpen(true)} className="btn btn-primary">
              Post First Project
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
            gap: '1.75rem'
          }}>
            {projects.map(p => (
              <div
                key={p.id}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--color-gray-200)',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{
                      backgroundColor: '#eff6ff',
                      color: '#1d4ed8',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.55rem',
                      borderRadius: 'var(--radius-full)',
                      textTransform: 'uppercase'
                    }}>
                      Stage: {p.stage}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--color-gray-500)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Clock size={13} /> {p.commitment_hours}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
                    {p.title}
                  </h3>
                  <div style={{ fontSize: '0.825rem', color: 'var(--color-gray-500)', marginBottom: '1rem' }}>
                    Initiated by: <strong>{p.creator?.full_name || 'Founder'}</strong>
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-gray-400)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      Problem Statement:
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-600)', lineHeight: 1.5 }}>
                      {p.problem_statement}
                    </p>
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-gray-400)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      Roles Needed:
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-primary-700)' }}>
                      {p.roles_needed}
                    </div>
                  </div>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-gray-400)', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                      Required Skills:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                      {p.required_skills.split(',').map((s, idx) => (
                        <span key={idx} style={{
                          backgroundColor: 'var(--color-gray-100)',
                          color: 'var(--color-gray-700)',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          padding: '0.15rem 0.5rem',
                          borderRadius: 'var(--radius-sm)'
                        }}>
                          {s.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--color-gray-100)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)' }}>
                    {p.join_requests_count || 0} applicants
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(p);
                      setJoinModalOpen(true);
                    }}
                    className="btn btn-primary"
                    style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
                  >
                    Request to Join Team
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Post Project Modal */}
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                  Post Collaboration Project
                </h3>
                <button onClick={() => setPostModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={20} color="var(--color-gray-400)" />
                </button>
              </div>

              <form onSubmit={handlePostProject} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Project or Startup Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CareSync AI or Campus Sustainability App"
                    value={postForm.title}
                    onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Problem Statement *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="What friction, pain point, or inefficiency are you solving?"
                    value={postForm.problem_statement}
                    onChange={(e) => setPostForm({ ...postForm, problem_statement: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', fontFamily: 'inherit' }}
                  ></textarea>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Proposed Solution *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="How does your application or platform solve this problem?"
                    value={postForm.proposed_solution}
                    onChange={(e) => setPostForm({ ...postForm, proposed_solution: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', fontFamily: 'inherit' }}
                  ></textarea>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Current Stage</label>
                    <select
                      value={postForm.stage}
                      onChange={(e) => setPostForm({ ...postForm, stage: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', backgroundColor: '#ffffff' }}
                    >
                      <option value="idea">Idea Stage</option>
                      <option value="prototype">Prototype / Wireframe</option>
                      <option value="mvp">MVP in Development</option>
                      <option value="launched">Launched / Testing</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Expected Weekly Commitment</label>
                    <input
                      type="text"
                      placeholder="e.g. 10-15 hrs/week"
                      value={postForm.commitment_hours}
                      onChange={(e) => setPostForm({ ...postForm, commitment_hours: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Roles Needed *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Frontend Dev, NLP Engineer, Co-Founder"
                      value={postForm.roles_needed}
                      onChange={(e) => setPostForm({ ...postForm, roles_needed: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Required Skills (Comma-Separated) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. React, Python, Docker, PyTorch"
                      value={postForm.required_skills}
                      onChange={(e) => setPostForm({ ...postForm, required_skills: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                  <button type="button" onClick={() => setPostModalOpen(false)} className="btn btn-outline">Cancel</button>
                  <button type="submit" disabled={actionLoading} className="btn btn-primary">
                    {actionLoading ? 'Publishing...' : 'Publish Collaboration Request'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Join Request Modal */}
        {joinModalOpen && selectedProject && (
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
              maxWidth: '520px',
              width: '100%',
              padding: '2rem',
              boxShadow: 'var(--shadow-xl)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                    Join {selectedProject.title}
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)' }}>
                    Needed roles: {selectedProject.roles_needed}
                  </div>
                </div>
                <button onClick={() => setJoinModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={20} color="var(--color-gray-400)" />
                </button>
              </div>

              <form onSubmit={handleJoinRequest} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Proposed Role *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lead Frontend Engineer"
                    value={joinForm.proposed_role}
                    onChange={(e) => setJoinForm({ ...joinForm, proposed_role: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Why are you a great match? *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Introduce your relevant experience, GitHub projects, and weekly availability..."
                    value={joinForm.message}
                    onChange={(e) => setJoinForm({ ...joinForm, message: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', fontFamily: 'inherit' }}
                  ></textarea>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setJoinModalOpen(false)} className="btn btn-outline">Cancel</button>
                  <button type="submit" disabled={actionLoading} className="btn btn-primary">
                    {actionLoading ? 'Sending...' : 'Submit Join Request'} <Send size={15} />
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
