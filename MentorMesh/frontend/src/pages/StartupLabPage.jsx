import React, { useState, useEffect } from 'react';
import { Rocket, Sparkles, CheckCircle2, AlertTriangle, HelpCircle, Download, FileText, Plus, Trash2, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function StartupLabPage() {
  const { user, isAuthenticated } = useAuth();
  const [ideas, setIdeas] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    title: '',
    target_audience: '',
    problem_statement: '',
    proposed_solution: '',
    industry: 'Technology & SaaS',
    stage: 'Idea Validation',
    budget: 'Bootstrapped (< ₹1 Lakh / $1,000)',
    available_skills: 'React Frontend, Python Architecture'
  });

  const loadIdeas = async () => {
    try {
      setLoading(true);
      const data = await api.startupLab.getIdeas();
      setIdeas(data);
      if (data.length > 0) {
        setSelectedIdea(data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadIdeas();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const handleCreateIdea = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert("Please log in to save and analyze startup ideas!");
      return;
    }
    try {
      setCreating(true);
      const res = await api.startupLab.createIdea(form);
      setIdeas(prev => [res, ...prev]);
      setSelectedIdea(res);
      setModalOpen(false);
      setForm({
        title: '',
        target_audience: '',
        problem_statement: '',
        proposed_solution: '',
        industry: 'Technology & SaaS',
        stage: 'Idea Validation',
        budget: 'Bootstrapped',
        available_skills: ''
      });
    } catch (err) {
      alert(err.message || "Failed to analyze startup idea");
    } finally {
      setCreating(false);
    }
  };

  const parsedReport = selectedIdea && selectedIdea.analysis_json ? JSON.parse(selectedIdea.analysis_json) : null;

  const exportReportText = () => {
    if (!parsedReport) return;
    const reportStr = JSON.stringify(parsedReport, null, 2);
    const blob = new Blob([reportStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedIdea.title.replace(/\s+/g, '_')}_Validation_Report.json`;
    a.click();
  };

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3rem 0 5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '1140px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#fdf2f8', color: '#db2777', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-full)', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              <Rocket size={16} /> Idea-to-Startup Validation Lab
            </div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>
              14-Section Lean Hypothesis Framework
            </h1>
            <p style={{ color: 'var(--color-gray-600)', maxWidth: '680px', marginTop: '0.35rem' }}>
              Structure your problem clarity, customer interview questions, MVP feature priorities, and 30-day execution sprints before writing code.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem', fontWeight: 700 }}
          >
            <Plus size={16} /> Validate New Startup Idea
          </button>
        </div>

        {/* Saved Ideas Selector Tabs */}
        {ideas.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}>
            {ideas.map(i => (
              <button
                key={i.id}
                onClick={() => setSelectedIdea(i)}
                style={{
                  backgroundColor: selectedIdea?.id === i.id ? 'var(--color-primary-800)' : '#ffffff',
                  color: selectedIdea?.id === i.id ? '#ffffff' : 'var(--color-gray-700)',
                  border: '1px solid',
                  borderColor: selectedIdea?.id === i.id ? 'var(--color-primary-800)' : 'var(--color-gray-300)',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {i.title}
              </button>
            ))}
          </div>
        )}

        {/* Selected Idea Report View */}
        {parsedReport ? (
          <div style={{ backgroundColor: '#ffffff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', padding: '2.5rem', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--color-gray-100)', paddingBottom: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
                  {parsedReport.metadata?.industry} • {parsedReport.metadata?.stage}
                </span>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-primary-900)', marginTop: '0.2rem' }}>
                  {parsedReport.title}
                </h2>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)' }}>
                  Target Audience: {parsedReport.metadata?.target_audience}
                </div>
              </div>

              <button
                type="button"
                onClick={exportReportText}
                className="btn btn-outline"
                style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Download size={15} /> Export Strategic JSON Report
              </button>
            </div>

            {/* 14 Sections Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {/* Section 1 & 2: Problem & Customer Profile */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
                <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-200)' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
                    {parsedReport.sections.problem_clarity?.title}
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-700)', lineHeight: 1.6 }}>
                    {parsedReport.sections.problem_clarity?.content}
                  </p>
                  <div style={{ marginTop: '0.75rem', fontSize: '0.78rem', fontWeight: 700, color: '#b45309' }}>
                    Status: {parsedReport.sections.problem_clarity?.status}
                  </div>
                </div>

                <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-200)' }}>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
                    {parsedReport.sections.target_customer_profile?.title}
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-700)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                    {parsedReport.sections.target_customer_profile?.content}
                  </p>
                  {parsedReport.sections.target_customer_profile?.personas?.map((p, idx) => (
                    <div key={idx} style={{ fontSize: '0.8rem', color: 'var(--color-gray-600)', marginBottom: '0.35rem' }}>
                      • <strong>{p.role}:</strong> {p.pain}
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 6: Customer Interview Questions */}
              <div style={{ backgroundColor: '#eff6ff', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid #bfdbfe' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1e3a8a', marginBottom: '0.75rem' }}>
                  {parsedReport.sections.customer_interview_questions?.title}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {parsedReport.sections.customer_interview_questions?.questions?.map((q, idx) => (
                    <div key={idx} style={{ fontSize: '0.875rem', color: '#1e40af', fontWeight: 500 }}>
                      {q}
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 7: MVP Feature Prioritization */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#15803d', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Must-Have Features
                  </div>
                  {parsedReport.sections.mvp_feature_prioritization?.must_have?.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: '#166534', marginBottom: '0.4rem' }}>
                      <CheckCircle2 size={14} color="#16a34a" /> {item}
                    </div>
                  ))}
                </div>

                <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fde68a', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#b45309', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Nice-To-Have Features
                  </div>
                  {parsedReport.sections.mvp_feature_prioritization?.nice_to_have?.map((item, idx) => (
                    <div key={idx} style={{ fontSize: '0.85rem', color: '#92400e', marginBottom: '0.4rem' }}>
                      • {item}
                    </div>
                  ))}
                </div>

                <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#b91c1c', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Omit For Now
                  </div>
                  {parsedReport.sections.mvp_feature_prioritization?.omit_for_now?.map((item, idx) => (
                    <div key={idx} style={{ fontSize: '0.85rem', color: '#991b1b', marginBottom: '0.4rem' }}>
                      • {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 14: 30-Day Execution Roadmap */}
              <div style={{ backgroundColor: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-200)' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '1rem' }}>
                  {parsedReport.sections.execution_roadmap_30_days?.title}
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  {parsedReport.sections.execution_roadmap_30_days?.weeks?.map((w, idx) => (
                    <div key={idx} style={{ backgroundColor: '#ffffff', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-gray-200)' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase' }}>
                        {w.week}
                      </div>
                      <p style={{ fontSize: '0.825rem', color: 'var(--color-gray-700)', marginTop: '0.4rem', lineHeight: 1.5 }}>
                        {w.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px dashed var(--color-gray-300)',
            padding: '4rem 2rem',
            textAlign: 'center'
          }}>
            <Rocket size={40} color="var(--color-gray-400)" style={{ margin: '0 auto 1rem auto' }} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-primary-900)' }}>
              No Startup Ideas Analyzed Yet
            </h3>
            <p style={{ color: 'var(--color-gray-500)', maxWidth: '440px', margin: '0.5rem auto 1.5rem auto', fontSize: '0.9rem' }}>
              Enter your startup idea, target audience, and problem statement to generate a 14-section validation framework.
            </p>
            <button onClick={() => setModalOpen(true)} className="btn btn-primary">
              Validate First Idea Now
            </button>
          </div>
        )}

        {/* Create Startup Idea Modal */}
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
              maxWidth: '640px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '2rem',
              boxShadow: 'var(--shadow-xl)'
            }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '1.25rem' }}>
                Validate New Startup Idea
              </h3>

              <form onSubmit={handleCreateIdea} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Startup Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CareSync AI or FinFlow Protocol"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Target Audience & Customer *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Independent Outpatient Clinics & Primary Care Physicians"
                    value={form.target_audience}
                    onChange={(e) => setForm({ ...form, target_audience: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Problem Statement *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="What specific friction or cost does this customer experience?"
                    value={form.problem_statement}
                    onChange={(e) => setForm({ ...form, problem_statement: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', fontFamily: 'inherit' }}
                  ></textarea>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Proposed Solution *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Describe how your product solves this problem..."
                    value={form.proposed_solution}
                    onChange={(e) => setForm({ ...form, proposed_solution: e.target.value })}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)', fontFamily: 'inherit' }}
                  ></textarea>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Industry</label>
                    <input
                      type="text"
                      placeholder="e.g. HealthTech & Clinical AI"
                      value={form.industry}
                      onChange={(e) => setForm({ ...form, industry: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Available Skills & Resources</label>
                    <input
                      type="text"
                      placeholder="e.g. React Frontend, Python Backend"
                      value={form.available_skills}
                      onChange={(e) => setForm({ ...form, available_skills: e.target.value })}
                      style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                  <button type="button" onClick={() => setModalOpen(false)} className="btn btn-outline">Cancel</button>
                  <button type="submit" disabled={creating} className="btn btn-primary">
                    {creating ? 'Analyzing Hypotheses...' : 'Generate 14-Section Report'}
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
