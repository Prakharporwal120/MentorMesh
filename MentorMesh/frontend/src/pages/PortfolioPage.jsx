import React, { useState, useEffect } from 'react';
import { FolderGit2, Plus, ExternalLink, Code2, CheckCircle2, Trash2, X, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function PortfolioPage() {
  const { user, isAuthenticated } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    skills_demonstrated: '',
    role_contribution: 'Sole Developer',
    repo_url: '',
    live_url: '',
    completion_date: '2026'
  });

  const loadPortfolio = async () => {
    try {
      setLoading(true);
      const data = await api.portfolio.getMy();
      setProjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadPortfolio();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const handleAddProject = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const res = await api.portfolio.add(form);
      setProjects(prev => [res, ...prev]);
      setModalOpen(false);
      setForm({
        title: '',
        description: '',
        skills_demonstrated: '',
        role_contribution: 'Sole Developer',
        repo_url: '',
        live_url: '',
        completion_date: '2026'
      });
    } catch (err) {
      alert("Failed to add project: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id) => {
    if (!confirm("Are you sure you want to remove this project?")) return;
    try {
      await api.portfolio.delete(id);
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3rem 0 5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '1080px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#eff6ff', color: '#2563eb', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-full)', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              <FolderGit2 size={16} /> Proof-of-Skill Portfolio
            </div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>
              Verified Practical Code Projects
            </h1>
            <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', marginTop: '0.35rem' }}>
              Demonstrate genuine engineering and product ability to recruiters through live repositories, working demos, and skill evidence.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem', fontWeight: 700 }}
          >
            <Plus size={16} /> Add Portfolio Project
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
            <div style={{ fontSize: '1.1rem', color: 'var(--color-gray-500)', fontWeight: 600 }}>
              Loading Portfolio Projects...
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
            <FolderGit2 size={40} color="var(--color-gray-400)" style={{ margin: '0 auto 1rem auto' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary-900)' }}>
              No Portfolio Projects Added Yet
            </h3>
            <p style={{ color: 'var(--color-gray-500)', maxWidth: '440px', margin: '0.5rem auto 1.5rem auto', fontSize: '0.9rem' }}>
              Adding concrete projects significantly boosts your Opportunity Graph match scores and proves your capabilities to hiring teams.
            </p>
            <button onClick={() => setModalOpen(true)} className="btn btn-primary">
              Add First Project Now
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                      {p.title}
                    </h3>
                    <button
                      onClick={() => handleDeleteProject(p.id)}
                      style={{ background: 'none', border: 'none', color: 'var(--color-gray-400)', cursor: 'pointer' }}
                      title="Delete Project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                    {p.description}
                  </p>

                  <div style={{ marginBottom: '1.25rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-gray-400)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                      Demonstrated Skills:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {p.skills_demonstrated.split(',').map((s, idx) => (
                        <span key={idx} style={{
                          backgroundColor: '#eff6ff',
                          color: '#1d4ed8',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          padding: '0.2rem 0.5rem',
                          borderRadius: 'var(--radius-sm)'
                        }}>
                          {s.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--color-gray-100)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-gray-500)' }}>
                    Role: {p.role_contribution || 'Contributor'}
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {p.repo_url && (
                      <a href={p.repo_url} target="_blank" rel="noreferrer" style={{ color: 'var(--color-primary-600)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', fontWeight: 600 }}>
                        <Code2 size={14} /> Code
                      </a>
                    )}
                    {p.live_url && (
                      <a href={p.live_url} target="_blank" rel="noreferrer" style={{ color: '#16a34a', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', fontWeight: 600 }}>
                        <ExternalLink size={14} /> Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Project Modal */}
        {modalOpen && (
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
              maxWidth: '580px',
              width: '100%',
              padding: '2rem',
              boxShadow: 'var(--shadow-xl)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                  Add Proof-of-Skill Project
                </h3>
                <button onClick={() => setModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={20} color="var(--color-gray-400)" />
                </button>
              </div>

              <form onSubmit={handleAddProject} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Project Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Distributed Task Queue or React Graph UI"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Description & Architecture *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Describe what the project does, key technical challenges solved, and results..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', fontFamily: 'inherit' }}
                  ></textarea>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Skills Demonstrated (Comma-Separated) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. React, Python, FastAPI, Docker, SQL"
                    value={form.skills_demonstrated}
                    onChange={(e) => setForm({ ...form, skills_demonstrated: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>GitHub / Repository URL</label>
                    <input
                      type="url"
                      placeholder="https://github.com/..."
                      value={form.repo_url}
                      onChange={(e) => setForm({ ...form, repo_url: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Live Demo URL</label>
                    <input
                      type="url"
                      placeholder="https://demo-app.com"
                      value={form.live_url}
                      onChange={(e) => setForm({ ...form, live_url: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                  <button type="button" onClick={() => setModalOpen(false)} className="btn btn-outline">Cancel</button>
                  <button type="submit" disabled={saving} className="btn btn-primary">
                    {saving ? 'Adding...' : 'Save Portfolio Project'}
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
