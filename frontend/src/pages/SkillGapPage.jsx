import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, AlertCircle, XCircle, Sparkles, ArrowRight, BookOpen, Clock } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ScoreMeter from '../components/ScoreMeter';

export default function SkillGapPage() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [targetRole, setTargetRole] = useState(user?.target_role || 'Full-Stack Software Engineer');
  const [customSkills, setCustomSkills] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [generatingRoadmap, setGeneratingRoadmap] = useState(false);

  const roles = [
    'Full-Stack Software Engineer',
    'Frontend React Specialist',
    'Backend Systems Engineer',
    'Machine Learning / AI Scientist',
    'Cloud DevOps & SRE Engineer',
    'Product Manager & Strategist'
  ];

  const runAnalysis = async (roleName = targetRole, skillsStr = customSkills) => {
    try {
      setLoading(true);
      const res = await api.matching.analyzeSkillGap({
        target_role: roleName,
        target_skills: skillsStr || undefined
      });
      setAnalysis(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runAnalysis();
  }, [isAuthenticated]);

  const handleGenerateRoadmap = async () => {
    try {
      setGeneratingRoadmap(true);
      await api.roadmaps.generate({
        target_role: targetRole,
        target_skills: customSkills || undefined
      });
      navigate('/roadmap');
    } catch (err) {
      alert("Failed to generate roadmap: " + err.message);
    } finally {
      setGeneratingRoadmap(false);
    }
  };

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3rem 0 5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '1080px' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
            Career Progression Tool
          </span>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)', marginTop: '0.2rem' }}>
            Skill-Gap Analyzer
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', marginTop: '0.35rem' }}>
            Compare your profile against target industry roles. Discover matched strengths, bridging priorities, and generate an actionable learning roadmap.
          </p>
        </div>

        {/* Role Selection Bar */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-gray-200)',
          padding: '1.5rem',
          marginBottom: '2rem',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                Select Target Career Track
              </label>
              <select
                value={targetRole}
                onChange={(e) => {
                  setTargetRole(e.target.value);
                  runAnalysis(e.target.value, customSkills);
                }}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-gray-300)',
                  fontSize: '0.9rem',
                  backgroundColor: '#ffffff'
                }}
              >
                {roles.map((r, idx) => (
                  <option key={idx} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                Optional: Custom Target Skills (Comma-Separated)
              </label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="e.g. Next.js, GraphQL, Kubernetes, Rust"
                  value={customSkills}
                  onChange={(e) => setCustomSkills(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-gray-300)',
                    fontSize: '0.9rem'
                  }}
                />
                <button
                  type="button"
                  onClick={() => runAnalysis(targetRole, customSkills)}
                  className="btn btn-primary"
                  style={{ padding: '0.65rem 1.25rem' }}
                >
                  Analyze
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Overview Card */}
        {analysis && (
          <div>
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-gray-200)',
              padding: '2rem',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '2rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <ScoreMeter score={analysis.match_percentage} size={84} strokeWidth={8} label="Alignment" />
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                    {analysis.target_role}
                  </h3>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-gray-600)', marginTop: '0.25rem' }}>
                    {analysis.matched_count} of {analysis.total_required} required competencies already verified or declared.
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#16a34a', fontWeight: 600, marginTop: '0.5rem' }}>
                    {analysis.recommendation}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGenerateRoadmap}
                disabled={generatingRoadmap}
                className="btn btn-primary"
                style={{ padding: '0.75rem 1.5rem', fontWeight: 700 }}
              >
                {generatingRoadmap ? 'Generating Roadmap...' : 'Generate My Learning Roadmap'} <ArrowRight size={16} />
              </button>
            </div>

            {/* Detailed Skills Breakdown Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.5rem'
            }}>
              {/* Matched Skills */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid #bbf7d0',
                padding: '1.5rem',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#16a34a' }}>
                  <CheckCircle2 size={20} />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                    Matched Strengths
                  </h4>
                </div>
                {analysis.skills.filter(s => s.status === 'matched').map((item, idx) => (
                  <div key={idx} style={{
                    padding: '0.75rem',
                    backgroundColor: '#f0fdf4',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '0.6rem'
                  }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#166534' }}>
                      {item.skill}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-600)', marginTop: '0.2rem' }}>
                      {item.description}
                    </div>
                  </div>
                ))}
                {analysis.skills.filter(s => s.status === 'matched').length === 0 && (
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)' }}>No direct skill matches declared yet.</p>
                )}
              </div>

              {/* Gaps to Bridge */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid #fed7aa',
                padding: '1.5rem',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#ea580c' }}>
                  <AlertCircle size={20} />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                    Skill Gaps to Bridge
                  </h4>
                </div>
                {analysis.skills.filter(s => s.status !== 'matched').map((item, idx) => (
                  <div key={idx} style={{
                    padding: '0.75rem',
                    backgroundColor: item.status === 'partial' ? '#fffbeb' : '#fff7ed',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '0.6rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem', color: item.status === 'partial' ? '#b45309' : '#c2410c' }}>
                        {item.skill}
                      </span>
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, padding: '0.15rem 0.45rem', borderRadius: 'var(--radius-full)', backgroundColor: '#ffffff', color: 'var(--color-gray-600)' }}>
                        Est. {item.estimated_hours}h
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-600)', marginTop: '0.25rem' }}>
                      {item.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
