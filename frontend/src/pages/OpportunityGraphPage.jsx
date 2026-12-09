import React, { useState, useEffect } from 'react';
import { Network, Sparkles, Filter, Info, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import OpportunityGraphVisualizer from '../components/OpportunityGraphVisualizer';

export default function OpportunityGraphPage() {
  const { user, isAuthenticated } = useAuth();
  const [graphData, setGraphData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated) {
      api.matching.getGraph()
        .then(data => setGraphData(data))
        .catch(() => loadFallbackGraph())
        .finally(() => setLoading(false));
    } else {
      loadFallbackGraph();
      setLoading(false);
    }
  }, [isAuthenticated]);

  const loadFallbackGraph = () => {
    setGraphData({
      nodes: [
        { id: 'user_node', label: user ? user.full_name : 'Your Profile', type: 'user', subtext: 'Full-Stack & Cloud Target' },
        { id: 'skill_react', label: 'React.js', type: 'skill' },
        { id: 'skill_python', label: 'Python / FastAPI', type: 'skill' },
        { id: 'skill_docker', label: 'Docker & Microservices', type: 'skill' },
        { id: 'skill_sql', label: 'PostgreSQL & Modeling', type: 'skill' },
        { id: 'opp_cloudscale', label: 'Junior Full-Stack Engineer', type: 'opportunity', subtext: 'CloudScale AI (92% Match)' },
        { id: 'opp_vertex', label: 'Machine Learning Intern', type: 'opportunity', subtext: 'Vertex AI Labs (75% Match)' },
        { id: 'mentor_marcus', label: 'Marcus Vance', type: 'mentor', subtext: 'Staff Eng @ CloudScale (Expert Mentor)' },
        { id: 'mentor_elena', label: 'Elena Rostova', type: 'mentor', subtext: 'Senior ML Scientist @ Vertex AI' },
        { id: 'team_caresync', label: 'CareSync AI', type: 'team', subtext: 'HealthTech (Seeking React Lead)' }
      ],
      edges: [
        { id: 'e1', source: 'user_node', target: 'skill_react', relationship: 'has_skill' },
        { id: 'e2', source: 'user_node', target: 'skill_python', relationship: 'has_skill' },
        { id: 'e3', source: 'user_node', target: 'skill_sql', relationship: 'has_skill' },
        { id: 'e4', source: 'opp_cloudscale', target: 'skill_react', relationship: 'requires_skill' },
        { id: 'e5', source: 'opp_cloudscale', target: 'skill_python', relationship: 'requires_skill' },
        { id: 'e6', source: 'opp_cloudscale', target: 'skill_docker', relationship: 'requires_skill' },
        { id: 'e7', source: 'mentor_marcus', target: 'skill_python', relationship: 'expert_in' },
        { id: 'e8', source: 'mentor_marcus', target: 'skill_docker', relationship: 'offers_guidance_in' },
        { id: 'e9', source: 'user_node', target: 'mentor_marcus', relationship: 'recommended_mentor' },
        { id: 'e10', source: 'team_caresync', target: 'skill_react', relationship: 'seeking_role_skill' },
        { id: 'e11', source: 'user_node', target: 'team_caresync', relationship: 'potential_teammate' },
        { id: 'e12', source: 'user_node', target: 'opp_cloudscale', relationship: 'high_compatibility' }
      ]
    });
  };

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3rem 0 5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '1180px' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#eff6ff', color: '#2563eb', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-full)', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            <Network size={16} /> Explainable AI Network
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>
            Opportunity Graph AI Explorer
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '720px', marginTop: '0.35rem' }}>
            Inspect how your declared skills connect you to relevant jobs, mentors, portfolio projects, and co-founder startup initiatives.
          </p>
        </div>

        {/* Explainability Methodology Banner */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-gray-200)',
          padding: '1.25rem',
          marginBottom: '2rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-gray-400)', textTransform: 'uppercase' }}>
              Skill Overlap (40%)
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-gray-700)', marginTop: '0.2rem' }}>
              Matches required technical keywords against declared competencies and project evidence.
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-gray-400)', textTransform: 'uppercase' }}>
              Career Goal Fit (20%)
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-gray-700)', marginTop: '0.2rem' }}>
              Aligns stated target role and aspirations with job titles and team needs.
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-gray-400)', textTransform: 'uppercase' }}>
              Project Relevance (15%)
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-gray-700)', marginTop: '0.2rem' }}>
              Rewards demonstrated practical code in GitHub repositories and demo applications.
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-gray-400)', textTransform: 'uppercase' }}>
              Format & Availability (25%)
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-gray-700)', marginTop: '0.2rem' }}>
              Considers work-mode (remote/hybrid), industry interest, and current readiness.
            </div>
          </div>
        </div>

        {/* Graph Visualizer Canvas */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
            <div style={{ fontSize: '1.1rem', color: 'var(--color-gray-500)', fontWeight: 600 }}>
              Rendering Opportunity Graph Network...
            </div>
          </div>
        ) : (
          graphData && <OpportunityGraphVisualizer graphData={graphData} />
        )}
      </div>
    </div>
  );
}
