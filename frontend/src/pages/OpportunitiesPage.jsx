import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Briefcase, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Sparkles, 
  Bookmark, 
  CheckCircle2, 
  X, 
  Send,
  AlertCircle
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import OpportunityCard from '../components/OpportunityCard';
import ScoreMeter from '../components/ScoreMeter';

export default function OpportunitiesPage() {
  const { user, isAuthenticated } = useAuth();
  const [opportunities, setOpportunities] = useState([]);
  const [recommendations, setRecommendations] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [workModeFilter, setWorkModeFilter] = useState('all');
  const [savedFilter, setSavedFilter] = useState(false);

  // Selected Opportunity Detail Modal
  const [selectedOpp, setSelectedOpp] = useState(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [coverNote, setCoverNote] = useState('');
  const [applyLoading, setApplyLoading] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);

  const loadOpportunities = async () => {
    try {
      setLoading(true);
      const data = await api.opportunities.getAll({
        q: searchTerm,
        opportunity_type: typeFilter,
        work_mode: workModeFilter
      });
      setOpportunities(data);

      if (isAuthenticated) {
        try {
          const recs = await api.matching.getRecommendations(20);
          const recMap = {};
          recs.forEach(r => {
            recMap[r.opportunity.id] = r;
          });
          setRecommendations(recMap);
        } catch (e) {
          console.warn("Recommendations load failed", e);
        }
      }
    } catch (err) {
      setError('Failed to load opportunities. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOpportunities();
  }, [typeFilter, workModeFilter, isAuthenticated]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadOpportunities();
  };

  const handleSaveToggle = async (oppId) => {
    if (!isAuthenticated) {
      alert("Please log in to save opportunities!");
      return;
    }
    try {
      const res = await api.opportunities.save(oppId);
      setOpportunities(prev => prev.map(o => o.id === oppId ? { ...o, is_saved: res.is_saved } : o));
    } catch (err) {
      console.error(err);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    if (!selectedOpp) return;
    if (!isAuthenticated) {
      alert("Please log in to submit applications!");
      return;
    }
    try {
      setApplyLoading(true);
      await api.opportunities.apply(selectedOpp.id, {
        opportunity_id: selectedOpp.id,
        cover_note: coverNote
      });
      setApplySuccess(true);
      setOpportunities(prev => prev.map(o => o.id === selectedOpp.id ? { ...o, has_applied: true } : o));
      setTimeout(() => {
        setApplySuccess(false);
        setApplyModalOpen(false);
        setCoverNote('');
      }, 2000);
    } catch (err) {
      alert(err.message || "Failed to apply");
    } finally {
      setApplyLoading(false);
    }
  };

  const filteredOpps = savedFilter ? opportunities.filter(o => o.is_saved) : opportunities;

  return (
    <div style={{ backgroundColor: 'var(--color-gray-50)', padding: '3rem 0 5rem 0', minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '1180px' }}>
        {/* Page Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--color-primary-600)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Opportunity Intelligence
          </span>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: 'var(--color-primary-900)', marginTop: '0.2rem' }}>
            Discover High-Match Opportunities
          </h1>
          <p style={{ color: 'var(--color-gray-600)', maxWidth: '680px', marginTop: '0.35rem' }}>
            Jobs, internships, hackathons, and startup collaborations scored with explainable Opportunity Graph AI.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-gray-200)',
          padding: '1.25rem',
          boxShadow: 'var(--shadow-sm)',
          marginBottom: '2rem'
        }}>
          <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
              <Search size={18} color="var(--color-gray-400)" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search by job title, skill (e.g. React, Python), or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.65rem 0.85rem 0.65rem 2.5rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-gray-300)',
                  fontSize: '0.9rem'
                }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ padding: '0.65rem 1.4rem' }}>
              Search
            </button>
          </form>

          {/* Filter Chips */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginTop: '1.25rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--color-gray-100)'
          }}>
            {/* Opportunity Type */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase' }}>Type:</span>
              {[
                { id: 'all', label: 'All' },
                { id: 'full_time', label: 'Full-Time' },
                { id: 'internship', label: 'Internships' },
                { id: 'startup_collab', label: 'Startup Collab' },
                { id: 'hackathon', label: 'Hackathons' }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setTypeFilter(t.id)}
                  style={{
                    backgroundColor: typeFilter === t.id ? 'var(--color-primary-800)' : 'var(--color-gray-100)',
                    color: typeFilter === t.id ? '#ffffff' : 'var(--color-gray-700)',
                    border: 'none',
                    borderRadius: 'var(--radius-full)',
                    padding: '0.25rem 0.75rem',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Work Mode & Saved Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <select
                value={workModeFilter}
                onChange={(e) => setWorkModeFilter(e.target.value)}
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-gray-300)',
                  fontSize: '0.8rem',
                  backgroundColor: '#ffffff'
                }}
              >
                <option value="all">Any Work Mode</option>
                <option value="remote">Remote Only</option>
                <option value="hybrid">Hybrid</option>
                <option value="onsite">Onsite</option>
              </select>

              {isAuthenticated && (
                <button
                  onClick={() => setSavedFilter(!savedFilter)}
                  style={{
                    backgroundColor: savedFilter ? '#eff6ff' : 'transparent',
                    border: '1px solid',
                    borderColor: savedFilter ? '#3b82f6' : 'var(--color-gray-300)',
                    color: savedFilter ? '#1d4ed8' : 'var(--color-gray-600)',
                    padding: '0.35rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <Bookmark size={14} fill={savedFilter ? "currentColor" : "none"} />
                  {savedFilter ? 'Showing Saved' : 'Filter Saved'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Content State */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
            <div style={{ fontSize: '1.1rem', color: 'var(--color-gray-500)', fontWeight: 600 }}>
              Analyzing Opportunity Graph & Ranking Matches...
            </div>
          </div>
        ) : filteredOpps.length === 0 ? (
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px dashed var(--color-gray-300)',
            padding: '4rem 2rem',
            textAlign: 'center'
          }}>
            <Briefcase size={40} color="var(--color-gray-400)" style={{ margin: '0 auto 1rem auto' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary-900)' }}>
              No Opportunities Found Matching Your Criteria
            </h3>
            <p style={{ color: 'var(--color-gray-500)', maxWidth: '440px', margin: '0.5rem auto 1.5rem auto', fontSize: '0.9rem' }}>
              Try broadening your filters or clearing search terms to explore all available listings in the ecosystem.
            </p>
            <button
              onClick={() => { setSearchTerm(''); setTypeFilter('all'); setWorkModeFilter('all'); setSavedFilter(false); }}
              className="btn btn-primary"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.5rem'
          }}>
            {filteredOpps.map(opp => {
              const rec = recommendations[opp.id];
              return (
                <OpportunityCard
                  key={opp.id}
                  opportunity={opp}
                  matchScore={rec ? rec.match_score : (isAuthenticated ? 65 : null)}
                  onSelect={(item) => setSelectedOpp(item)}
                  onSaveToggle={handleSaveToggle}
                  isSaved={opp.is_saved}
                />
              );
            })}
          </div>
        )}

        {/* Detail Modal */}
        {selectedOpp && (
          <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            zIndex: 1000
          }}>
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '2rem',
              position: 'relative',
              boxShadow: 'var(--shadow-xl)'
            }}>
              <button
                type="button"
                onClick={() => setSelectedOpp(null)}
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  right: '1.25rem',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--color-gray-400)'
                }}
              >
                <X size={22} />
              </button>

              <div style={{ marginBottom: '1.25rem' }}>
                <span style={{
                  backgroundColor: '#e0f2fe',
                  color: '#0369a1',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '0.2rem 0.6rem',
                  borderRadius: 'var(--radius-full)',
                  textTransform: 'uppercase'
                }}>
                  {selectedOpp.opportunity_type.replace('_', ' ')}
                </span>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-primary-900)', marginTop: '0.5rem' }}>
                  {selectedOpp.title}
                </h2>
                <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-gray-600)' }}>
                  {selectedOpp.organization_name}
                </div>
              </div>

              {/* Explainable match breakdown if calculated */}
              {recommendations[selectedOpp.id] && (
                <div style={{
                  backgroundColor: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, color: '#166534', fontSize: '0.9rem' }}>
                      <Sparkles size={16} /> Explainable Opportunity Graph Score: {recommendations[selectedOpp.id].match_score}%
                    </div>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.825rem', color: '#15803d', lineHeight: 1.5 }}>
                    {recommendations[selectedOpp.id].reasons.map((r, rIdx) => (
                      <li key={rIdx}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Overview Details */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem', marginBottom: '1.5rem', backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}>
                <div><strong>Location:</strong> {selectedOpp.location} ({selectedOpp.work_mode})</div>
                <div><strong>Compensation:</strong> {selectedOpp.compensation || 'Competitive'}</div>
                <div><strong>Experience:</strong> {selectedOpp.preferred_experience || 'Open to all'}</div>
                <div><strong>Deadline:</strong> {selectedOpp.deadline || 'Rolling'}</div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.4rem' }}>
                  Opportunity Description
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-gray-700)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                  {selectedOpp.description}
                </p>
              </div>

              <div style={{ marginBottom: '1.75rem' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
                  Required Competencies
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {selectedOpp.required_skills.split(',').map((s, idx) => (
                    <span key={idx} style={{
                      backgroundColor: '#eff6ff',
                      color: '#1d4ed8',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      padding: '0.25rem 0.65rem',
                      borderRadius: 'var(--radius-sm)'
                    }}>
                      {s.trim()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', borderTop: '1px solid var(--color-gray-100)', paddingTop: '1.25rem' }}>
                <button
                  type="button"
                  onClick={() => setSelectedOpp(null)}
                  className="btn btn-outline"
                >
                  Close
                </button>

                {selectedOpp.has_applied ? (
                  <button className="btn" disabled style={{ backgroundColor: '#dcfce7', color: '#15803d', border: 'none' }}>
                    <CheckCircle2 size={16} /> Application Submitted
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setApplyModalOpen(true)}
                    className="btn btn-primary"
                  >
                    Apply with Profile & Portfolio
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Apply Modal */}
        {applyModalOpen && selectedOpp && (
          <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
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
              maxWidth: '540px',
              width: '100%',
              padding: '2rem',
              boxShadow: 'var(--shadow-xl)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                    Apply for {selectedOpp.title}
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)' }}>
                    Organization: {selectedOpp.organization_name}
                  </div>
                </div>
                <button onClick={() => setApplyModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  <X size={20} color="var(--color-gray-400)" />
                </button>
              </div>

              {applySuccess ? (
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <CheckCircle2 size={40} color="#16a34a" style={{ margin: '0 auto 0.75rem auto' }} />
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#166534' }}>Application Submitted!</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', marginTop: '0.25rem' }}>
                    The hiring team has received your profile and proof-of-skill projects.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApply}>
                  <div style={{ marginBottom: '1.25rem' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-gray-700)', marginBottom: '0.4rem' }}>
                      Cover Note & Project Highlights
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Highlight relevant projects, GitHub repositories, or technical experience..."
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-gray-300)',
                        fontSize: '0.9rem',
                        fontFamily: 'inherit'
                      }}
                    ></textarea>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)', marginTop: '0.3rem' }}>
                      Your verified skills and public portfolio projects will be automatically attached.
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      onClick={() => setApplyModalOpen(false)}
                      className="btn btn-outline"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={applyLoading}
                      className="btn btn-primary"
                    >
                      {applyLoading ? 'Submitting...' : 'Submit Application'} <Send size={15} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
