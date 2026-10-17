import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Sparkles, UserCheck, ShieldAlert } from 'lucide-react';

export default function DemoRoleSwitcher() {
  const { user, demoLogin } = useAuth();
  const navigate = useNavigate();
  const [switching, setSwitching] = useState(false);

  const roles = [
    { id: 'student', label: 'Student', email: 'student@mentormesh.edu' },
    { id: 'professional', label: 'Job Seeker', email: 'alex.chen@mentormesh.edu' },
    { id: 'founder', label: 'Startup Founder', email: 'sarah.founder@mentormesh.edu' },
    { id: 'mentor', label: 'Mentor / Alumni', email: 'elena.mentor@mentormesh.edu' },
    { id: 'recruiter', label: 'Recruiter', email: 'recruiter@mentormesh.edu' },
    { id: 'college_admin', label: 'College Admin', email: 'dean.sharma@mentormesh.edu' },
  ];

  const handleSwitch = async (roleId) => {
    try {
      setSwitching(true);
      await demoLogin(roleId);
      navigate('/dashboard');
    } catch (err) {
      console.error('Failed to switch role', err);
    } finally {
      setSwitching(false);
    }
  };

  return (
    <div style={{
      backgroundColor: '#071329',
      borderBottom: '1px solid rgba(59, 130, 246, 0.2)',
      padding: '0.4rem 1rem',
      fontSize: '0.78rem',
      color: '#94a3b8',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '0.5rem',
      zIndex: 101
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <Sparkles size={14} color="#60a5fa" />
        <span style={{ fontWeight: 700, color: '#f8fafc' }}>Demo Ecosystem Evaluator:</span>
        <span>Current: <strong style={{ color: '#38bdf8' }}>{user ? `${user.full_name} (${user.role.toUpperCase()})` : 'Guest / Logged Out'}</strong></span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Switch Role:</span>
        {roles.map(r => (
          <button
            key={r.id}
            onClick={() => handleSwitch(r.id)}
            disabled={switching}
            style={{
              backgroundColor: user?.role === r.id ? 'var(--color-primary-600)' : 'rgba(255, 255, 255, 0.08)',
              color: user?.role === r.id ? '#ffffff' : '#cbd5e1',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              padding: '0.2rem 0.55rem',
              fontSize: '0.72rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'background var(--transition-fast)'
            }}
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}
