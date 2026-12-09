import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Layers, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  UserPlus, 
  Trash2, 
  Target, 
  ArrowUpRight,
  ShieldCheck,
  RefreshCw,
  FolderGit2
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import TrustBadge from '../components/TrustBadge';

export default function TeamSkillMapPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [skillMap, setSkillMap] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // Load user's projects
  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const projList = await api.teamSkills.getProjects();
      setProjects(projList);
      if (projList.length > 0) {
        const initialId = projList[0].id;
        setSelectedProjectId(initialId);
        await loadProjectDetails(initialId);
      }
    } catch (err) {
      console.error('Failed to load projects:', err);
      setMessage({ type: 'error', text: err.message || 'Failed to load projects' });
    } finally {
      setLoading(false);
    }
  };

  const loadProjectDetails = async (projId) => {
    try {
      const [mapData, candData] = await Promise.all([
        api.teamSkills.getMap(projId),
        api.teamSkills.getCandidates(projId)
      ]);
      setSkillMap(mapData);
      setCandidates(candData);
    } catch (err) {
      console.error('Failed to load project skill map:', err);
      setMessage({ type: 'error', text: err.message || 'Failed to load team skill analysis' });
    }
  };

  const handleSelectProject = async (projId) => {
    setSelectedProjectId(projId);
    setMessage(null);
    await loadProjectDetails(projId);
  };

  const handleAddMember = async (candidate) => {
    if (!selectedProjectId) return;
    try {
      setActionLoading(true);
      await api.teamSkills.addMember(selectedProjectId, {
        user_id: candidate.user_id,
        role_title: candidate.fills_domain ? `${candidate.fills_domain} Lead` : 'Team Contributor',
        domain: candidate.fills_domain || 'Frontend'
      });
      setMessage({ type: 'success', text: `Added ${candidate.full_name} to your project team!` });
      await loadProjectDetails(selectedProjectId);
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to add team member' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleRemoveMember = async (userId) => {
    if (!selectedProjectId) return;
    if (!window.confirm('Remove this member from the project team?')) return;
    try {
      setActionLoading(true);
      await api.teamSkills.removeMember(selectedProjectId, userId);
      setMessage({ type: 'success', text: 'Team member removed.' });
      await loadProjectDetails(selectedProjectId);
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to remove member' });
    } finally {
      setActionLoading(false);
    }
  };

  const getDomainColor = (domain) => {
    switch (domain) {
      case 'Frontend': return '#2563eb';
      case 'Backend': return '#059669';
      case 'AI/ML': return '#7c3aed';
      case 'DevOps': return '#ea580c';
      case 'Product/UX': return '#db2777';
      case 'Business': return '#ca8a04';
      default: return '#475569';
    }
  };

  return (
    <div style={{ padding: '2.5rem 0 4rem', minHeight: 'calc(100vh - 70px)', backgroundColor: 'var(--color-gray-50, #f8fafc)' }}>
      <div className="container">
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="badge" style={{ backgroundColor: '#f0fdf4', color: '#15803d', fontWeight: 700 }}>
                <Layers size={13} style={{ display: 'inline', marginRight: '4px' }} /> Multidisciplinary Matrix
              </span>
              <span className="badge" style={{ backgroundColor: '#eff6ff', color: '#1d4ed8', fontWeight: 700 }}>
                <Sparkles size={13} style={{ display: 'inline', marginRight: '4px' }} /> Smart Gap Filling
              </span>
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
              Team Skill Map & Talent Matcher
            </h1>
            <p style={{ color: 'var(--color-gray-600)', fontSize: '0.95rem' }}>
              Analyze multidisciplinary domain coverage across Engineering, AI, Design, and Business. Identify gaps and recruit verified talent.
            </p>
          </div>

          {/* Project Selector Dropdown */}
          {projects.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569' }}>Project:</span>
              <select
                className="select"
                value={selectedProjectId || ''}
                onChange={(e) => handleSelectProject(Number(e.target.value))}
                style={{
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  padding: '0.5rem 1rem',
                  borderRadius: '10px',
                  borderColor: '#cbd5e1'
                }}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.stage})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {message && (
          <div style={{
            padding: '1rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem',
            backgroundColor: message.type === 'success' ? '#f0fdf4' : '#fef2f2',
            border: `1px solid ${message.type === 'success' ? '#86efac' : '#fca5a5'}`,
            color: message.type === 'success' ? '#166534' : '#991b1b',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            fontSize: '0.9rem'
          }}>
            {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
            <span>{message.text}</span>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>
            <RefreshCw size={28} className="spin" style={{ margin: '0 auto 0.75rem' }} />
            <p>Analyzing multidisciplinary project capabilities...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
            <FolderGit2 size={48} style={{ color: '#94a3b8', margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b' }}>No Startup Projects Found</h3>
            <p style={{ color: '#64748b', maxWidth: '460px', margin: '0.5rem auto 1.5rem' }}>
              Create a collaboration project in Startup Lab or Teammate Finder to analyze your multidisciplinary team skill matrix.
            </p>
          </div>
        ) : (
          <>
            {/* Top Overview: Readiness Score & Critical Gaps Alert */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              {/* Readiness Card */}
              <div className="card" style={{
                padding: '1.75rem',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem'
              }}>
                <div style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  background: `conic-gradient(#2563eb ${(skillMap?.overall_readiness_score || 0) * 3.6}deg, #e2e8f0 0deg)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <div style={{
                    width: '74px',
                    height: '74px',
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#1e293b' }}>
                      {skillMap?.overall_readiness_score || 0}%
                    </span>
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Readiness</span>
                  </div>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.25rem' }}>
                    {skillMap?.project_title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                    <span style={{
                      backgroundColor: '#eff6ff',
                      color: '#1d4ed8',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.5rem',
                      borderRadius: '6px'
                    }}>
                      Stage: {skillMap?.project_stage}
                    </span>
                    <span style={{
                      backgroundColor: '#f1f5f9',
                      color: '#475569',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '0.2rem 0.5rem',
                      borderRadius: '6px'
                    }}>
                      {skillMap?.team_members?.length || 0} Team Members
                    </span>
                  </div>
                  <p style={{ fontSize: '0.825rem', color: '#64748b', margin: 0 }}>
                    Multidisciplinary score measuring product launch & MVP execution velocity.
                  </p>
                </div>
              </div>

              {/* Critical Gaps Alert Card */}
              <div className="card" style={{
                padding: '1.75rem',
                backgroundColor: skillMap?.critical_gaps?.length > 0 ? '#fffbeb' : '#f0fdf4',
                border: `1px solid ${skillMap?.critical_gaps?.length > 0 ? '#fde68a' : '#bbf7d0'}`,
                borderRadius: '16px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  {skillMap?.critical_gaps?.length > 0 ? (
                    <AlertTriangle size={20} color="#d97706" />
                  ) : (
                    <CheckCircle2 size={20} color="#16a34a" />
                  )}
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: 800,
                    color: skillMap?.critical_gaps?.length > 0 ? '#92400e' : '#166534',
                    margin: 0
                  }}>
                    {skillMap?.critical_gaps?.length > 0 ? 'Critical Team Gaps Detected' : 'Full Domain Coverage Achieved'}
                  </h3>
                </div>

                <p style={{ fontSize: '0.85rem', color: skillMap?.critical_gaps?.length > 0 ? '#b45309' : '#15803d', margin: '0 0 0.75rem' }}>
                  {skillMap?.critical_gaps?.length > 0
                    ? `Your startup lacks active coverage in ${skillMap.critical_gaps.join(', ')}. Review recommendations below to close these gaps.`
                    : 'Congratulations! Your startup team covers all 6 key disciplines (Frontend, Backend, AI, DevOps, Product, and Business).'}
                </p>

                {skillMap?.critical_gaps?.length > 0 && (
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {skillMap.critical_gaps.map((gap, i) => (
                      <span key={i} style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #f59e0b',
                        color: '#b45309',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 700
                      }}>
                        Missing: {gap}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 6-Domain Skill Coverage Matrix */}
            <div className="card" style={{ padding: '1.75rem', marginBottom: '2rem', borderRadius: '16px' }}>
              <div style={{ marginBottom: '1.25rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)', margin: '0 0 0.25rem' }}>
                  Multidisciplinary Domain Matrix
                </h2>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                  Benchmark of your team's collective skills across 6 core startup disciplines.
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1rem'
              }}>
                {skillMap?.domain_matrix?.map((dm, idx) => {
                  const domainColor = getDomainColor(dm.domain);
                  return (
                    <div key={idx} style={{
                      padding: '1.25rem',
                      borderRadius: '12px',
                      backgroundColor: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span style={{ fontWeight: 800, color: '#1e293b', fontSize: '0.95rem' }}>
                            {dm.domain}
                          </span>
                          <span style={{
                            fontSize: '0.75rem',
                            fontWeight: 800,
                            padding: '0.15rem 0.5rem',
                            borderRadius: '9999px',
                            backgroundColor: dm.score >= 60 ? '#ecfdf5' : dm.score >= 30 ? '#eff6ff' : '#fef2f2',
                            color: dm.score >= 60 ? '#059669' : dm.score >= 30 ? '#2563eb' : '#dc2626'
                          }}>
                            {dm.coverage_level}
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div style={{
                          height: '8px',
                          borderRadius: '4px',
                          backgroundColor: '#e2e8f0',
                          overflow: 'hidden',
                          marginBottom: '0.5rem'
                        }}>
                          <div style={{
                            width: `${dm.score}%`,
                            height: '100%',
                            backgroundColor: domainColor,
                            borderRadius: '4px',
                            transition: 'width 0.4s ease'
                          }} />
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b' }}>
                        <span>Filled by: {dm.filled_count} member{dm.filled_count !== 1 ? 's' : ''}</span>
                        <span style={{ fontWeight: 700, color: '#334155' }}>{dm.score}% Coverage</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Team Roster & Recommendations 2-Column Section */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
              gap: '2rem'
            }}>
              {/* Left Column: Active Team Roster */}
              <div className="card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    Active Team Roster ({skillMap?.team_members?.length || 0})
                  </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {skillMap?.team_members?.map((member) => (
                    <div key={member.user_id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      border: '1px solid #f1f5f9',
                      backgroundColor: '#ffffff',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.02)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          backgroundColor: getDomainColor(member.domain),
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: '0.9rem'
                        }}>
                          {member.full_name ? member.full_name.charAt(0) : 'U'}
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                            <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.9rem' }}>
                              {member.full_name}
                            </span>
                            {member.is_owner && (
                              <span style={{ fontSize: '0.65rem', backgroundColor: '#e0f2fe', color: '#0284c7', padding: '0.1rem 0.4rem', borderRadius: '4px', fontWeight: 700 }}>
                                OWNER
                              </span>
                            )}
                            <TrustBadge
                              isVerified={true}
                              badge={member.verification_badge || 'silver_verified'}
                              trustScore={member.trust_score || 90}
                              size="sm"
                              showScore={false}
                            />
                          </div>
                          <div style={{ fontSize: '0.775rem', color: '#64748b' }}>
                            {member.role_title} &bull; <strong style={{ color: getDomainColor(member.domain) }}>{member.domain}</strong>
                          </div>
                        </div>
                      </div>

                      {!member.is_owner && (
                        <button
                          type="button"
                          onClick={() => handleRemoveMember(member.user_id)}
                          disabled={actionLoading}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#94a3b8',
                            cursor: 'pointer',
                            padding: '0.4rem'
                          }}
                          title="Remove from team"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: AI Recommended Gap-Filling Candidates */}
              <div className="card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.15rem' }}>
                      Recommended Gap Fillers
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                      Verified talent with skills matching your startup's missing domains.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {candidates.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
                      <CheckCircle2 size={32} style={{ margin: '0 auto 0.5rem', color: '#16a34a' }} />
                      <p style={{ fontSize: '0.875rem' }}>No urgent candidate matches needed.</p>
                    </div>
                  ) : (
                    candidates.map((cand) => (
                      <div key={cand.user_id} style={{
                        padding: '1rem',
                        borderRadius: '12px',
                        border: '1px solid #e2e8f0',
                        backgroundColor: '#ffffff',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                              <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.925rem' }}>
                                {cand.full_name}
                              </span>
                              <TrustBadge
                                isVerified={true}
                                badge={cand.verification_badge || 'silver_verified'}
                                trustScore={cand.trust_score || 90}
                                size="sm"
                              />
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.1rem' }}>
                              {cand.headline || `${cand.role} Candidate`}
                            </div>
                          </div>

                          {cand.fills_domain && (
                            <span style={{
                              backgroundColor: '#ecfdf5',
                              color: '#065f46',
                              fontSize: '0.7rem',
                              fontWeight: 800,
                              padding: '0.2rem 0.5rem',
                              borderRadius: '6px',
                              border: '1px solid #a7f3d0'
                            }}>
                              Fills {cand.fills_domain}
                            </span>
                          )}
                        </div>

                        {/* Skills */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                          {cand.skills?.slice(0, 4).map((sk, idx) => (
                            <span key={idx} style={{
                              backgroundColor: '#f1f5f9',
                              color: '#334155',
                              fontSize: '0.725rem',
                              padding: '0.15rem 0.45rem',
                              borderRadius: '4px'
                            }}>
                              {sk}
                            </span>
                          ))}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.65rem' }}>
                          <button
                            type="button"
                            onClick={() => handleAddMember(cand)}
                            disabled={actionLoading}
                            className="btn btn-primary"
                            style={{
                              fontSize: '0.8rem',
                              padding: '0.35rem 0.85rem',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.35rem'
                            }}
                          >
                            <UserPlus size={14} /> Add to Team
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
