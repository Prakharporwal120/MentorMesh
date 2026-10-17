import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert,
  Users, 
  Briefcase, 
  FileText, 
  Compass, 
  Lightbulb, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle,
  Search, 
  Filter,
  Check,
  XCircle,
  Scan,
  Award,
  AlertTriangle,
  Flag
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import TrustBadge from '../components/TrustBadge';

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [message, setMessage] = useState(null);
  const [activeTab, setActiveTab] = useState('reports'); // 'reports' | 'users' | 'scanner'
  const [reportFilter, setReportFilter] = useState('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  // Content Scanner State
  const [scanText, setScanText] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [scanning, setScanning] = useState(false);

  // Resolution modal / note
  const [resolvingId, setResolvingId] = useState(null);
  const [resolutionNote, setResolutionNote] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsData, usersData] = await Promise.all([
        api.admin.getStats(),
        api.admin.getUsers()
      ]);
      setStats(statsData);
      setUsers(usersData);
    } catch (err) {
      console.error('Failed to load admin data', err);
      setMessage({ type: 'error', text: err.message || 'Access denied or admin data unavailable' });
    } finally {
      setLoading(false);
    }
  };

  const fetchReports = async (status) => {
    try {
      setReportsLoading(true);
      const res = await api.trustSafety.getReports(status === 'all' ? null : status);
      setReports(res);
    } catch (err) {
      console.error('Failed to load trust reports:', err);
    } finally {
      setReportsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    fetchReports(reportFilter);
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await api.admin.updateUserRole(userId, newRole);
      setMessage({ type: 'success', text: `User role updated to ${newRole}` });
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to update user role' });
    }
  };

  const handleResolveReport = async (reportId, status) => {
    try {
      await api.trustSafety.resolveReport(reportId, {
        status,
        resolution_note: resolutionNote || `Report ${status} by Platform Administrator.`
      });
      setMessage({ type: 'success', text: `Report #${reportId} marked as ${status}. Target trust standing updated.` });
      setResolvingId(null);
      setResolutionNote('');
      await fetchReports(reportFilter);
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to resolve report' });
    }
  };

  const handleRunScan = async (e) => {
    e.preventDefault();
    if (!scanText.trim()) return;
    try {
      setScanning(true);
      const res = await api.trustSafety.scanContent(scanText.trim());
      setScanResult(res);
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Content scan failed' });
    } finally {
      setScanning(false);
    }
  };

  const handleResetEcosystem = async () => {
    if (!window.confirm('Are you sure you want to re-seed the entire MentorMesh AI demo ecosystem? All custom additions will be restored to default demo state.')) {
      return;
    }
    try {
      setResetting(true);
      const res = await api.admin.resetDemo();
      setMessage({ type: 'success', text: res.message || 'Ecosystem reset and re-seeded successfully.' });
      await fetchData();
      await fetchReports(reportFilter);
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Failed to reset ecosystem' });
    } finally {
      setResetting(false);
    }
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = (u.full_name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (u.email || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const pendingCount = reports.filter(r => r.status === 'pending').length;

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
              <span className="badge" style={{ backgroundColor: '#fee2e2', color: '#991b1b', fontWeight: 700 }}>
                <ShieldCheck size={14} style={{ display: 'inline', marginRight: '4px' }} /> Platform Administration
              </span>
              <span className="badge" style={{ backgroundColor: '#eff6ff', color: '#1d4ed8', fontWeight: 700 }}>
                MentorMesh AI Trust & Safety
              </span>
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
              Moderation & Trust & Safety Controls
            </h1>
            <p style={{ color: 'var(--color-gray-600)', fontSize: '0.95rem' }}>
              Review scam alerts, resolve community reports, manage user verification badges, and test automated text scanners.
            </p>
          </div>

          <button
            onClick={handleResetEcosystem}
            disabled={resetting}
            className="btn btn-outline"
            style={{
              borderColor: '#dc2626',
              color: '#dc2626',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <RefreshCw size={16} className={resetting ? 'spin' : ''} />
            {resetting ? 'Resetting Ecosystem...' : 'Reset & Re-Seed Demo'}
          </button>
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
            gap: '0.75rem'
          }}>
            {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span>{message.text}</span>
          </div>
        )}

        {/* Global KPI Cards */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <div className="loading-spinner" />
          </div>
        ) : (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1.25rem',
              marginBottom: '2rem'
            }}>
              <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Users size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                    {stats?.total_users || 0}
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-gray-500)' }}>Total Registered Users</div>
                </div>
              </div>

              <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Briefcase size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                    {stats?.total_opportunities || 0}
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-gray-500)' }}>Active Opportunities</div>
                </div>
              </div>

              <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                    {stats?.total_applications || 0}
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-gray-500)' }}>Talent Applications</div>
                </div>
              </div>

              <div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#fff1f2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShieldAlert size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#dc2626' }}>
                    {pendingCount}
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-gray-500)' }}>Pending Scam Reports</div>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              borderBottom: '2px solid #e2e8f0',
              marginBottom: '1.5rem'
            }}>
              <button
                type="button"
                onClick={() => setActiveTab('reports')}
                style={{
                  padding: '0.75rem 1.25rem',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  border: 'none',
                  borderBottom: activeTab === 'reports' ? '3px solid #dc2626' : '3px solid transparent',
                  backgroundColor: 'transparent',
                  color: activeTab === 'reports' ? '#dc2626' : '#64748b',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <ShieldAlert size={18} />
                <span>Trust & Safety Queue</span>
                {pendingCount > 0 && (
                  <span style={{ backgroundColor: '#dc2626', color: '#fff', fontSize: '0.7rem', padding: '0.1rem 0.45rem', borderRadius: '9999px', fontWeight: 800 }}>
                    {pendingCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('users')}
                style={{
                  padding: '0.75rem 1.25rem',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  border: 'none',
                  borderBottom: activeTab === 'users' ? '3px solid #2563eb' : '3px solid transparent',
                  backgroundColor: 'transparent',
                  color: activeTab === 'users' ? '#2563eb' : '#64748b',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Users size={18} />
                <span>User Roles & Verification</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('scanner')}
                style={{
                  padding: '0.75rem 1.25rem',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  border: 'none',
                  borderBottom: activeTab === 'scanner' ? '3px solid #7c3aed' : '3px solid transparent',
                  backgroundColor: 'transparent',
                  color: activeTab === 'scanner' ? '#7c3aed' : '#64748b',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Scan size={18} />
                <span>Scam Scanner Sandbox</span>
              </button>
            </div>

            {/* TAB 1: TRUST & SAFETY REPORTS QUEUE */}
            {activeTab === 'reports' && (
              <div className="card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)', margin: '0 0 0.25rem' }}>
                      Incident Moderation Queue
                    </h2>
                    <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                      Investigate user reports regarding upfront training fees, deposits, harassment, or fake job postings.
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {['pending', 'resolved', 'dismissed', 'all'].map((filterVal) => (
                      <button
                        key={filterVal}
                        type="button"
                        onClick={() => {
                          setReportFilter(filterVal);
                          fetchReports(filterVal);
                        }}
                        style={{
                          padding: '0.35rem 0.75rem',
                          borderRadius: '8px',
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          border: reportFilter === filterVal ? '1px solid #dc2626' : '1px solid #cbd5e1',
                          backgroundColor: reportFilter === filterVal ? '#fef2f2' : '#ffffff',
                          color: reportFilter === filterVal ? '#dc2626' : '#64748b',
                          textTransform: 'capitalize'
                        }}
                      >
                        {filterVal}
                      </button>
                    ))}
                  </div>
                </div>

                {reportsLoading ? (
                  <div style={{ textAlign: 'center', padding: '3rem' }}>
                    <RefreshCw size={24} className="spin" style={{ margin: '0 auto 0.5rem', color: '#dc2626' }} />
                    <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Refreshing moderation reports...</p>
                  </div>
                ) : reports.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
                    <CheckCircle2 size={40} style={{ margin: '0 auto 0.5rem', color: '#16a34a' }} />
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#334155' }}>Queue Clean</h3>
                    <p style={{ fontSize: '0.85rem' }}>No reports matching filter "{reportFilter}".</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {reports.map((rep) => (
                      <div key={rep.id} style={{
                        padding: '1.25rem',
                        borderRadius: '12px',
                        border: rep.is_scam_flagged ? '1px solid #fecaca' : '1px solid #e2e8f0',
                        backgroundColor: rep.is_scam_flagged ? '#fff5f5' : '#ffffff',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <span style={{
                              fontWeight: 800,
                              fontSize: '0.85rem',
                              color: rep.status === 'pending' ? '#b91c1c' : rep.status === 'resolved' ? '#15803d' : '#64748b',
                              backgroundColor: rep.status === 'pending' ? '#fee2e2' : rep.status === 'resolved' ? '#dcfce7' : '#f1f5f9',
                              padding: '0.2rem 0.6rem',
                              borderRadius: '9999px',
                              textTransform: 'uppercase'
                            }}>
                              {rep.status}
                            </span>
                            <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.95rem' }}>
                              Report #{rep.id}: {rep.reason?.replace('_', ' ').toUpperCase()}
                            </span>
                            {rep.is_scam_flagged && (
                              <span style={{
                                backgroundColor: '#dc2626',
                                color: '#ffffff',
                                fontSize: '0.7rem',
                                fontWeight: 800,
                                padding: '0.15rem 0.45rem',
                                borderRadius: '4px'
                              }}>
                                ⚠️ SCAM PATTERN TRIGGERED
                              </span>
                            )}
                          </div>
                          <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                            Reported {new Date(rep.created_at).toLocaleDateString()}
                          </span>
                        </div>

                        {/* Metadata row */}
                        <div style={{ fontSize: '0.825rem', color: '#475569', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                          <span><strong>Target:</strong> {rep.target_type} ID #{rep.target_id}</span>
                          <span><strong>Reporter:</strong> User ID #{rep.reporter_id}</span>
                        </div>

                        {/* Description */}
                        <div style={{
                          backgroundColor: '#f8fafc',
                          padding: '0.75rem 1rem',
                          borderRadius: '8px',
                          fontSize: '0.875rem',
                          color: '#334155',
                          lineHeight: 1.5,
                          borderLeft: '3px solid #dc2626'
                        }}>
                          {rep.description}
                        </div>

                        {/* Resolution Note if resolved */}
                        {rep.resolution_note && (
                          <div style={{ fontSize: '0.8rem', color: '#15803d', backgroundColor: '#f0fdf4', padding: '0.5rem 0.75rem', borderRadius: '6px' }}>
                            ✓ <strong>Resolution:</strong> {rep.resolution_note}
                          </div>
                        )}

                        {/* Actions if pending */}
                        {rep.status === 'pending' && (
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem' }}>
                            <button
                              type="button"
                              onClick={() => handleResolveReport(rep.id, 'dismissed')}
                              className="btn btn-outline"
                              style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem' }}
                            >
                              <XCircle size={14} style={{ display: 'inline', marginRight: '4px' }} />
                              Dismiss
                            </button>
                            <button
                              type="button"
                              onClick={() => handleResolveReport(rep.id, 'resolved')}
                              className="btn btn-primary"
                              style={{
                                backgroundColor: '#dc2626',
                                borderColor: '#dc2626',
                                fontSize: '0.8rem',
                                padding: '0.35rem 0.85rem'
                              }}
                            >
                              <Check size={14} style={{ display: 'inline', marginRight: '4px' }} />
                              Confirm Scam & Flag Target
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: USER ROLES & TRUST VERIFICATION */}
            {activeTab === 'users' && (
              <div className="card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                      Ecosystem User Roster ({filteredUsers.length})
                    </h2>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-500)' }}>
                      Manage permissions, trust scores, and verified partner badges.
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative' }}>
                      <Search size={16} style={{ position: 'absolute', left: '10px', top: '10px', color: '#94a3b8' }} />
                      <input
                        type="text"
                        className="input"
                        placeholder="Search name or email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ paddingLeft: '32px', fontSize: '0.875rem', width: '220px' }}
                      />
                    </div>

                    <select
                      className="select"
                      value={roleFilter}
                      onChange={(e) => setRoleFilter(e.target.value)}
                      style={{ fontSize: '0.875rem', width: '160px' }}
                    >
                      <option value="all">All Roles</option>
                      <option value="student">Student</option>
                      <option value="professional">Professional</option>
                      <option value="founder">Startup Founder</option>
                      <option value="mentor">Mentor / Alumni</option>
                      <option value="recruiter">Recruiter</option>
                      <option value="college_admin">College Admin</option>
                      <option value="admin">Platform Admin</option>
                    </select>
                  </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid var(--color-gray-200)', color: 'var(--color-gray-600)' }}>
                        <th style={{ padding: '0.75rem' }}>User Profile</th>
                        <th style={{ padding: '0.75rem' }}>Trust Standing</th>
                        <th style={{ padding: '0.75rem' }}>Email</th>
                        <th style={{ padding: '0.75rem' }}>Role</th>
                        <th style={{ padding: '0.75rem', textAlign: 'right' }}>Role Assignment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((u) => (
                        <tr key={u.id} style={{ borderBottom: '1px solid var(--color-gray-100)' }}>
                          <td style={{ padding: '0.875rem 0.75rem' }}>
                            <div style={{ fontWeight: 700, color: 'var(--color-primary-900)' }}>{u.full_name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>ID #{u.id}</div>
                          </td>
                          <td style={{ padding: '0.875rem 0.75rem' }}>
                            <TrustBadge
                              isVerified={u.is_verified ?? true}
                              badge={u.verification_badge || 'silver_verified'}
                              trustScore={u.trust_score ?? 85}
                              size="sm"
                            />
                          </td>
                          <td style={{ padding: '0.875rem 0.75rem', color: 'var(--color-gray-700)' }}>
                            {u.email}
                          </td>
                          <td style={{ padding: '0.875rem 0.75rem' }}>
                            <span style={{
                              padding: '0.2rem 0.6rem',
                              borderRadius: '9999px',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              backgroundColor: 
                                u.role === 'admin' ? '#fee2e2' :
                                u.role === 'founder' ? '#fef3c7' :
                                u.role === 'recruiter' ? '#ecfdf5' :
                                u.role === 'mentor' ? '#f5f3ff' :
                                u.role === 'college_admin' ? '#e0f2fe' : '#eff6ff',
                              color:
                                u.role === 'admin' ? '#991b1b' :
                                u.role === 'founder' ? '#92400e' :
                                u.role === 'recruiter' ? '#065f46' :
                                u.role === 'mentor' ? '#5b21b6' :
                                u.role === 'college_admin' ? '#075985' : '#1e40af'
                            }}>
                              {u.role}
                            </span>
                          </td>
                          <td style={{ padding: '0.875rem 0.75rem', textAlign: 'right' }}>
                            <select
                              value={u.role}
                              onChange={(e) => handleRoleChange(u.id, e.target.value)}
                              style={{
                                padding: '0.3rem 0.6rem',
                                borderRadius: 'var(--radius-sm)',
                                border: '1px solid var(--color-gray-300)',
                                fontSize: '0.8125rem',
                                fontWeight: 600,
                                backgroundColor: '#fff'
                              }}
                            >
                              <option value="student">student</option>
                              <option value="professional">professional</option>
                              <option value="founder">founder</option>
                              <option value="mentor">mentor</option>
                              <option value="recruiter">recruiter</option>
                              <option value="college_admin">college_admin</option>
                              <option value="admin">admin</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: SCAM SCANNER SANDBOX */}
            {activeTab === 'scanner' && (
              <div className="card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
                <div style={{ marginBottom: '1.25rem' }}>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)', margin: '0 0 0.25rem' }}>
                    Automated Scam Pattern Analyzer
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                    Test the MentorMesh Trust & Safety heuristic rules engine against suspicious job descriptions or messages.
                  </p>
                </div>

                <form onSubmit={handleRunScan} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <textarea
                    className="input"
                    rows={4}
                    value={scanText}
                    onChange={(e) => setScanText(e.target.value)}
                    placeholder="Paste job posting text, email, or chat snippet here to test (e.g., 'Selected candidates must deposit a registration fee of 5000 before onboarding')..."
                    style={{ width: '100%', fontSize: '0.9rem', resize: 'vertical' }}
                  />

                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <button
                      type="submit"
                      disabled={scanning || !scanText.trim()}
                      className="btn btn-primary"
                      style={{
                        backgroundColor: '#7c3aed',
                        borderColor: '#7c3aed',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.85rem'
                      }}
                    >
                      <Scan size={16} />
                      {scanning ? 'Scanning...' : 'Run Trust Scanner'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setScanText('We require an upfront training fee and registration deposit before starting this remote internship.')}
                      style={{
                        background: 'none',
                        border: '1px dashed #cbd5e1',
                        borderRadius: '6px',
                        padding: '0.4rem 0.75rem',
                        fontSize: '0.8rem',
                        color: '#64748b',
                        cursor: 'pointer'
                      }}
                    >
                      Load Sample Scam Text
                    </button>
                  </div>
                </form>

                {scanResult && (
                  <div style={{
                    marginTop: '1.5rem',
                    padding: '1.25rem',
                    borderRadius: '12px',
                    backgroundColor: scanResult.is_flagged ? '#fffbeb' : '#f0fdf4',
                    border: `1px solid ${scanResult.is_flagged ? '#fde68a' : '#bbf7d0'}`
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      {scanResult.is_flagged ? (
                        <AlertTriangle size={20} color="#d97706" />
                      ) : (
                        <CheckCircle2 size={20} color="#16a34a" />
                      )}
                      <h4 style={{
                        fontWeight: 800,
                        margin: 0,
                        color: scanResult.is_flagged ? '#92400e' : '#166534'
                      }}>
                        {scanResult.is_flagged ? 'Potential Scam Pattern Detected' : 'Content Passed Trust Scanner'}
                      </h4>
                    </div>

                    <p style={{ fontSize: '0.875rem', color: scanResult.is_flagged ? '#b45309' : '#15803d', margin: '0 0 0.5rem' }}>
                      {scanResult.message}
                    </p>

                    {scanResult.flagged_terms?.length > 0 && (
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {scanResult.flagged_terms.map((term, i) => (
                          <span key={i} style={{
                            backgroundColor: '#fee2e2',
                            color: '#991b1b',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            padding: '0.15rem 0.5rem',
                            borderRadius: '4px'
                          }}>
                            Trigger: "{term}"
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
