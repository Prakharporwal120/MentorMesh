import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Clock, ExternalLink, Trash2, Sparkles, BookOpen, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function LearningRoadmapPage() {
  const { user, isAuthenticated } = useAuth();
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRoadmaps = async () => {
    try {
      setLoading(true);
      const data = await api.roadmaps.getAll();
      setRoadmaps(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadRoadmaps();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const handleToggleItem = async (itemId) => {
    try {
      const res = await api.roadmaps.toggleItem(itemId);
      setRoadmaps(prev => prev.map(rm => ({
        ...rm,
        items: rm.items.map(it => it.id === itemId ? { ...it, is_completed: res.is_completed } : it)
      })));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteRoadmap = async (roadmapId) => {
    if (!confirm("Are you sure you want to remove this learning roadmap?")) return;
    try {
      await api.roadmaps.delete(roadmapId);
      setRoadmaps(prev => prev.filter(rm => rm.id !== roadmapId));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3rem 0 5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
              Execution & Progress Tracking
            </span>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)', marginTop: '0.2rem' }}>
              My Learning Roadmaps
            </h1>
            <p style={{ color: 'var(--color-gray-600)', maxWidth: '600px', marginTop: '0.35rem' }}>
              Actionable checklists and practice exercises generated from your skill-gap evaluations.
            </p>
          </div>

          <Link to="/skill-gap" className="btn btn-primary" style={{ padding: '0.65rem 1.25rem', fontSize: '0.875rem' }}>
            + Analyze New Role
          </Link>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
            <div style={{ fontSize: '1.1rem', color: 'var(--color-gray-500)', fontWeight: 600 }}>
              Loading Learning Roadmaps...
            </div>
          </div>
        ) : roadmaps.length === 0 ? (
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px dashed var(--color-gray-300)',
            padding: '4rem 2rem',
            textAlign: 'center'
          }}>
            <BookOpen size={40} color="var(--color-gray-400)" style={{ margin: '0 auto 1rem auto' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-primary-900)' }}>
              No Active Learning Roadmaps Yet
            </h3>
            <p style={{ color: 'var(--color-gray-500)', maxWidth: '440px', margin: '0.5rem auto 1.5rem auto', fontSize: '0.9rem' }}>
              Use the Skill-Gap Analyzer to compare your profile against target roles and generate a step-by-step roadmap with practice exercises.
            </p>
            <Link to="/skill-gap" className="btn btn-primary">
              Generate My First Roadmap <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {roadmaps.map(rm => {
              const completedCount = rm.items.filter(i => i.is_completed).length;
              const totalCount = rm.items.length;
              const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

              return (
                <div
                  key={rm.id}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--color-gray-200)',
                    padding: '2rem',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
                        Target Career Milestone
                      </span>
                      <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-primary-900)', marginTop: '0.2rem' }}>
                        {rm.target_role}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteRoadmap(rm.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-gray-400)',
                        cursor: 'pointer',
                        padding: '0.4rem'
                      }}
                      title="Delete Roadmap"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div style={{ marginBottom: '1.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--color-gray-700)' }}>
                      <span>Progression Completion</span>
                      <span>{completedCount} of {totalCount} Completed ({pct}%)</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', backgroundColor: '#10b981', transition: 'width 0.4s ease' }}></div>
                    </div>
                  </div>

                  {/* Checklist Items */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {rm.items.map(item => (
                      <div
                        key={item.id}
                        style={{
                          backgroundColor: item.is_completed ? '#f8fafc' : '#ffffff',
                          border: '1px solid',
                          borderColor: item.is_completed ? '#e2e8f0' : 'var(--color-gray-200)',
                          borderRadius: 'var(--radius-md)',
                          padding: '1.25rem',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '1rem',
                          transition: 'border-color var(--transition-fast)'
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleItem(item.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            marginTop: '2px',
                            color: item.is_completed ? '#10b981' : 'var(--color-gray-400)'
                          }}
                        >
                          {item.is_completed ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                        </button>

                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                            <h4 style={{
                              fontSize: '1.05rem',
                              fontWeight: 700,
                              color: item.is_completed ? 'var(--color-gray-500)' : 'var(--color-primary-900)',
                              textDecoration: item.is_completed ? 'line-through' : 'none'
                            }}>
                              {item.skill_name}
                            </h4>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                              <span style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                padding: '0.15rem 0.5rem',
                                borderRadius: 'var(--radius-full)',
                                backgroundColor: item.priority === 'critical' ? '#fee2e2' : '#fef3c7',
                                color: item.priority === 'critical' ? '#b91c1c' : '#b45309',
                                textTransform: 'uppercase'
                              }}>
                                {item.priority}
                              </span>
                              <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                <Clock size={12} /> ~{item.estimated_hours}h
                              </span>
                            </div>
                          </div>

                          <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', margin: '0.5rem 0', lineHeight: 1.5 }}>
                            {item.practice_activity}
                          </p>

                          {item.project_idea && (
                            <div style={{ fontSize: '0.8rem', color: 'var(--color-primary-700)', backgroundColor: '#eff6ff', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-sm)', marginTop: '0.5rem' }}>
                              <strong>Portfolio Evidence Idea:</strong> {item.project_idea}
                            </div>
                          )}

                          {item.resource_url && (
                            <a
                              href={item.resource_url}
                              target="_blank"
                              rel="noreferrer"
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--color-primary-600)', fontWeight: 600, marginTop: '0.5rem' }}
                            >
                              Explore Documentation & Tutorials <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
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
