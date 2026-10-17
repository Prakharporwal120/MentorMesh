import React, { useState, useEffect } from 'react';
import { Award, Building2, TrendingUp, Users, CheckCircle2, Download, AlertCircle, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CollegeDashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated) {
      Promise.all([
        api.college.getAnalytics(),
        api.college.getStudents()
      ])
        .then(([analyticsData, studentsData]) => {
          setAnalytics(analyticsData);
          setStudents(studentsData);
        })
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const handleExportCSV = () => {
    if (!students || students.length === 0) return;
    const headers = "ID,Name,Email,Role,Major,Skills,ExperienceYears\n";
    const rows = students.map(s => `"${s.id}","${s.full_name}","${s.email}","${s.role}","${s.student_profile?.major || ''}","${s.skills || ''}","${s.experience_years || 0}"`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Institutional_Placement_Report_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3rem 0 5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '1140px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#fffbeb', color: '#b45309', padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-full)', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              <Award size={16} /> College & Placement Intelligence
            </div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>
              Institutional Student Readiness Analytics
            </h1>
            <p style={{ color: 'var(--color-gray-600)', maxWidth: '640px', marginTop: '0.35rem' }}>
              Aggregated placement intelligence, industry skill demand tracking, and student portfolio completion rates.
            </p>
          </div>

          <button
            type="button"
            onClick={handleExportCSV}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Download size={16} /> Export Placement Report (CSV)
          </button>
        </div>

        {/* Aggregate KPI Cards */}
        {analytics && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.5rem'
          }}>
            <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>
                Students Tracked
              </div>
              <div style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--color-primary-900)', marginTop: '0.25rem' }}>
                {analytics.total_students}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#16a34a', marginTop: '0.2rem' }}>
                Active in Placement Cohort
              </div>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>
                Avg Readiness Score
              </div>
              <div style={{ fontSize: '2.2rem', fontWeight: 900, color: '#2563eb', marginTop: '0.25rem' }}>
                {analytics.avg_readiness_score}%
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', marginTop: '0.2rem' }}>
                Self-Reported & Verified Portfolio
              </div>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>
                Portfolios Completed
              </div>
              <div style={{ fontSize: '2.2rem', fontWeight: 900, color: '#10b981', marginTop: '0.25rem' }}>
                {analytics.portfolios_completed}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', marginTop: '0.2rem' }}>
                With GitHub / Demo Evidence
              </div>
            </div>

            <div style={{ backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>
                Active Applications
              </div>
              <div style={{ fontSize: '2.2rem', fontWeight: 900, color: '#7c3aed', marginTop: '0.25rem' }}>
                {analytics.active_applications}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', marginTop: '0.2rem' }}>
                Across Partner Opportunities
              </div>
            </div>
          </div>
        )}

        {/* Skill Gap Trends Grid */}
        {analytics && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.75rem', marginBottom: '2.5rem' }}>
            {/* Top In-Demand Skills */}
            <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '1.25rem' }}>
                Industry Employer Skill Demand
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {analytics.top_demanded_skills?.map((item, idx) => (
                  <div key={idx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--color-primary-900)' }}>{item.skill}</span>
                      <span style={{ color: '#2563eb' }}>{item.readiness_rate} Student Readiness</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', backgroundColor: '#e2e8f0', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{ width: item.readiness_rate, height: '100%', backgroundColor: '#3b82f6' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Industry Interest Distribution */}
            <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '1.25rem' }}>
                Student Target Industry Distribution
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {analytics.industry_distribution?.map((item, idx) => (
                  <div key={idx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
                      <span style={{ color: 'var(--color-primary-900)' }}>{item.industry}</span>
                      <span style={{ color: '#059669' }}>{item.student_interest}% Interest</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', backgroundColor: '#e2e8f0', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{ width: `${item.student_interest}%`, height: '100%', backgroundColor: '#10b981' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Student Roster Table */}
        <div style={{ backgroundColor: '#ffffff', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-gray-200)', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '1.25rem' }}>
            Authorized Student Placement Roster
          </h3>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--color-gray-200)', color: 'var(--color-gray-500)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Student Name</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Major / Degree</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Target Role</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Key Skills</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Profile Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id} style={{ borderBottom: '1px solid var(--color-gray-100)' }}>
                    <td style={{ padding: '0.85rem 0.5rem', fontWeight: 700, color: 'var(--color-primary-900)' }}>
                      {s.full_name}
                    </td>
                    <td style={{ padding: '0.85rem 0.5rem', color: 'var(--color-gray-600)' }}>
                      {s.student_profile?.major || 'Computer Science'} ({s.student_profile?.graduation_year || 2026})
                    </td>
                    <td style={{ padding: '0.85rem 0.5rem', color: 'var(--color-primary-700)', fontWeight: 600 }}>
                      {s.target_role || s.student_profile?.career_goal || 'Full-Stack Software Engineer'}
                    </td>
                    <td style={{ padding: '0.85rem 0.5rem', color: 'var(--color-gray-600)' }}>
                      {s.skills ? s.skills.split(',').slice(0, 3).join(', ') : 'React, Python, SQL'}
                    </td>
                    <td style={{ padding: '0.85rem 0.5rem' }}>
                      <span style={{ backgroundColor: '#dcfce7', color: '#15803d', fontSize: '0.75rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-full)' }}>
                        Active Profile
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
