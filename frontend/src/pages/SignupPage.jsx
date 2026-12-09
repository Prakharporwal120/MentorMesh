import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Network, GraduationCap, Briefcase, User, Rocket, Award, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Common fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [headline, setHeadline] = useState('');
  const [location, setLocation] = useState('');
  const [skills, setSkills] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [institutionName, setInstitutionName] = useState('');

  // Student fields
  const [major, setMajor] = useState('');
  const [studentGradYear, setStudentGradYear] = useState('2026');
  const [careerGoal, setCareerGoal] = useState('');

  // Mentor/Alumni/Professional/Recruiter fields
  const [company, setCompany] = useState('');
  const [currentRole, setCurrentRole] = useState('');
  const [industry, setIndustry] = useState('Technology');
  const [yearsExperience, setYearsExperience] = useState('2');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    const payload = {
      email,
      password,
      full_name: fullName,
      role,
      headline: headline || `${fullName} - ${role.replace('_', ' ').toUpperCase()}`,
      location,
      skills,
      target_role: targetRole,
      institution_name: institutionName,
      career_goal: careerGoal
    };

    if (role === 'student') {
      payload.major = major || 'Computer Science';
      payload.student_grad_year = parseInt(studentGradYear, 10);
      payload.career_goal = careerGoal || 'Full-Stack Software Engineer';
    } else {
      payload.company = company || 'Tech Ventures';
      payload.current_role = currentRole || 'Engineering Specialist';
      payload.industry = industry;
      payload.years_of_experience = parseInt(yearsExperience, 10);
    }

    try {
      await signup(payload);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed. Please check your information.');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { id: 'student', label: 'Student', icon: <GraduationCap size={16} /> },
    { id: 'professional', label: 'Job Seeker', icon: <User size={16} /> },
    { id: 'founder', label: 'Startup Founder', icon: <Rocket size={16} /> },
    { id: 'mentor', label: 'Mentor / Alumni', icon: <Briefcase size={16} /> },
    { id: 'recruiter', label: 'Recruiter', icon: <Briefcase size={16} /> },
    { id: 'college_admin', label: 'College Admin', icon: <Award size={16} /> }
  ];

  return (
    <div style={{ padding: '3.5rem 1rem', display: 'flex', justifyContent: 'center', backgroundColor: 'var(--color-gray-50)' }}>
      <div className="card" style={{ maxWidth: '680px', width: '100%', padding: '2.5rem', boxShadow: 'var(--shadow-lg)', backgroundColor: '#ffffff', borderRadius: 'var(--radius-lg)' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '3.25rem',
            height: '3.25rem',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, #2563eb, #0ea5e9)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem',
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)'
          }}>
            <Network size={28} />
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 900, color: 'var(--color-primary-900)' }}>Join MentorMesh AI</h1>
          <p style={{ color: 'var(--color-gray-500)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Choose your role in the ecosystem to personalize your experience
          </p>

          {/* Role selector pill toggle */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.4rem',
            justifyContent: 'center',
            marginTop: '1.25rem'
          }}>
            {roles.map(r => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  border: '1px solid',
                  borderColor: role === r.id ? 'var(--color-primary-600)' : 'var(--color-gray-300)',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: role === r.id ? 'var(--color-primary-50)' : '#ffffff',
                  color: role === r.id ? 'var(--color-primary-700)' : 'var(--color-gray-700)',
                  cursor: 'pointer'
                }}
              >
                {r.icon}
                <span>{r.label}</span>
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div style={{
            backgroundColor: 'var(--color-danger-50)',
            border: '1px solid var(--color-danger-100)',
            color: 'var(--color-danger-700)',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.875rem',
            marginBottom: '1.25rem'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Alex Rivera"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Email Address *</label>
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Password (min 6 chars) *</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Location / City</label>
              <input
                type="text"
                placeholder="e.g. Austin, TX or Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Professional Headline</label>
            <input
              type="text"
              placeholder="e.g. Senior CS Undergrad | Aspiring Full-Stack & Cloud Engineer"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>Skills (comma-separated)</label>
            <input
              type="text"
              placeholder="e.g. React, Python, FastAPI, Docker, SQL"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              style={{ width: '100%', padding: '0.65rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-300)' }}
            />
          </div>

          {/* Role specific dynamic fields */}
          {(role === 'student' || role === 'professional') && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>College / Institution</label>
                <input
                  type="text"
                  placeholder="e.g. Texas Tech University"
                  value={institutionName}
                  onChange={(e) => setInstitutionName(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-gray-300)' }}
                />
              </div>
              {role === 'student' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Major</label>
                  <input
                    type="text"
                    placeholder="e.g. Computer Science"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-gray-300)' }}
                  />
                </div>
              )}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Target Job Role</label>
                <input
                  type="text"
                  placeholder="e.g. Full-Stack Software Engineer"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-gray-300)' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Career Goal</label>
                <input
                  type="text"
                  placeholder="e.g. Full-Stack Engineer at a high-scale startup"
                  value={careerGoal}
                  onChange={(e) => setCareerGoal(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-gray-300)' }}
                />
              </div>
              {role === 'student' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Graduation Year</label>
                  <input
                    type="number"
                    placeholder="2026"
                    value={studentGradYear}
                    onChange={(e) => setStudentGradYear(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-gray-300)' }}
                  />
                </div>
              )}
            </div>
          )}

          {(role === 'founder' || role === 'recruiter' || role === 'mentor') && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Organization / Company</label>
                <input
                  type="text"
                  placeholder="e.g. CloudScale AI or Apex Tech"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-gray-300)' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Current Role / Title</label>
                <input
                  type="text"
                  placeholder="e.g. Staff Engineer, Founder & CEO, or Recruiter"
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-gray-300)' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Industry</label>
                <input
                  type="text"
                  placeholder="e.g. Technology, HealthTech, FinTech"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-gray-300)' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>Years of Experience</label>
                <input
                  type="number"
                  placeholder="3"
                  value={yearsExperience}
                  onChange={(e) => setYearsExperience(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-gray-300)' }}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', padding: '0.8rem', fontWeight: 700, fontSize: '0.95rem', marginTop: '0.5rem' }}
          >
            {loading ? 'Creating Account...' : 'Complete Registration'} <ArrowRight size={16} />
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
          Already registered?{' '}
          <Link to="/login" style={{ color: 'var(--color-primary-600)', fontWeight: 700 }}>
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}
