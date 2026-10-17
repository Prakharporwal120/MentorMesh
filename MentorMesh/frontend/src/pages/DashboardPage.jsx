import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Sparkles, 
  Briefcase, 
  ArrowRight, 
  Building2, 
  CheckCircle, 
  Clock, 
  Settings,
  Compass,
  Lightbulb,
  FileCode2,
  TrendingUp,
  Award,
  BookOpen,
  Send,
  Inbox,
  AlertCircle,
  Bot,
  Layers
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import ScoreMeter from '../components/ScoreMeter';
import OpportunityCard from '../components/OpportunityCard';
import StatusBadge from '../components/StatusBadge';
import TrustBadge from '../components/TrustBadge';

export default function DashboardPage() {
  const { user, isStudent, isAlumni, isRecruiter, isCollegeAdmin, isFounder } = useAuth();
  
  const [recommendedOpps, setRecommendedOpps] = useState([]);
  const [recommendedMentors, setRecommendedMentors] = useState([]);
  const [teammateProjects, setTeammateProjects] = useState([]);
  const [myApplications, setMyApplications] = useState([]);
  const [myRoadmap, setMyRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [oppsRes, mentorsRes, teamsRes, appsRes, roadmapRes] = await Promise.allSettled([
          api.matching.getOpportunities(3),
          api.matching.getMentors(3),
          api.teammates.getAll(),
          api.opportunities.getMyApplications(),
          api.roadmaps.getCurrent()
        ]);

        if (oppsRes.status === 'fulfilled' && oppsRes.value) {
          setRecommendedOpps(oppsRes.value.recommendations || []);
        }
        if (mentorsRes.status === 'fulfilled' && mentorsRes.value) {
          setRecommendedMentors(mentorsRes.value.slice(0, 3));
        }
        if (teamsRes.status === 'fulfilled' && teamsRes.value) {
          setTeammateProjects(teamsRes.value.slice(0, 2));
        }
        if (appsRes.status === 'fulfilled' && appsRes.value) {
          setMyApplications(appsRes.value.slice(0, 3));
        }
        if (roadmapRes.status === 'fulfilled' && roadmapRes.value) {
          setMyRoadmap(roadmapRes.value);
        }
      } catch (err) {
        console.error('Error loading dashboard data', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Calculate profile completeness
  const calculateCompleteness = () => {
    let score = 20; // Base account
    if (user?.full_name) score += 15;
    if (user?.headline) score += 15;
    if (user?.skills && user.skills.length > 0) score += 20;
    if (user?.location) score += 10;
    if (user?.bio || user?.education) score += 20;
    return Math.min(score, 100);
  };

  const completeness = calculateCompleteness();
  const userSkills = user?.skills || ['Python', 'React', 'FastAPI'];

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        {/* Welcome Hero / Profile Completeness Banner */}
        <div style={{
          backgroundColor: 'var(--color-primary-900)',
          borderRadius: 'var(--radius-xl)',
          padding: '2.25rem',
          color: 'var(--color-white)',
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-primary-600)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.75rem',
              fontWeight: 700,
              border: '3px solid rgba(255, 255, 255, 0.25)'
            }}>
              {user?.full_name?.charAt(0) || 'U'}
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-white)' }}>
                  Welcome back, {user?.full_name}!
                </h1>
                <span style={{
                  fontSize: '0.75rem',
                  backgroundColor: '#2563eb',
                  color: '#eff6ff',
                  padding: '0.2rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: 700,
                  textTransform: 'uppercase'
                }}>
                  {user?.role || 'STUDENT'}
                </span>
                <TrustBadge
                  isVerified={user?.is_verified ?? true}
                  badge={user?.verification_badge || 'silver_verified'}
                  trustScore={user?.trust_score ?? 85}
                  size="sm"
                />
              </div>
              <p style={{ color: 'var(--color-gray-300)', fontSize: '0.9375rem', maxWidth: '650px' }}>
                {user?.headline || 'Explore explainable skill-based opportunities, AI mentorship, and co-founder matchmaking.'}
              </p>
            </div>
          </div>

          {/* Profile Completeness Widget */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            padding: '1.25rem 1.5rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            minWidth: '240px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.8125rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-gray-300)' }}>
                Profile Readiness
              </span>
              <span style={{ fontSize: '0.9375rem', fontWeight: 800, color: '#60a5fa' }}>
                {completeness}%
              </span>
            </div>
            <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.75rem' }}>
              <div style={{ width: `${completeness}%`, height: '100%', backgroundColor: '#38bdf8', borderRadius: '4px' }} />
            </div>
            <Link to="/profile" style={{ fontSize: '0.8125rem', color: '#93c5fd', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Settings size={13} /> Complete your skills & portfolio &rarr;
            </Link>
          </div>
        </div>

        {/* Quick Navigation Hubs */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2.5rem'
        }}>
          <Link to="/opportunities" className="card card-hover" style={{ textDecoration: 'none', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '10px', backgroundColor: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Briefcase size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--color-primary-900)' }}>Opportunities</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>Jobs & Internships</div>
            </div>
          </Link>

          <Link to="/graph" className="card card-hover" style={{ textDecoration: 'none', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '10px', backgroundColor: '#faf5ff', color: '#9333ea', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Compass size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--color-primary-900)' }}>Graph AI™</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>Visual relationship web</div>
            </div>
          </Link>

          <Link to="/skill-gap" className="card card-hover" style={{ textDecoration: 'none', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '10px', backgroundColor: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--color-primary-900)' }}>Skill-Gap Analyzer</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>Target role roadmap</div>
            </div>
          </Link>

          <Link to="/teammates" className="card card-hover" style={{ textDecoration: 'none', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '10px', backgroundColor: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--color-primary-900)' }}>Co-Founders</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>Startup collaboration</div>
            </div>
          </Link>

          <Link to="/startup-lab" className="card card-hover" style={{ textDecoration: 'none', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '10px', backgroundColor: '#fff1f2', color: '#e11d48', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Lightbulb size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--color-primary-900)' }}>Startup Lab</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>Idea validation & MVP</div>
            </div>
          </Link>

          <Link to="/portfolio" className="card card-hover" style={{ textDecoration: 'none', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '10px', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileCode2 size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--color-primary-900)' }}>Proof-of-Skill</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>Project evidence</div>
            </div>
          </Link>

          <Link to="/career-chat" className="card card-hover" style={{ textDecoration: 'none', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.875rem', border: '1px solid #bfdbfe', backgroundColor: '#f0f9ff' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '10px', backgroundColor: '#dbeafe', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: '#1e40af' }}>AI Career Chat</div>
              <div style={{ fontSize: '0.75rem', color: '#3b82f6' }}>Grounded advisory bot</div>
            </div>
          </Link>

          <Link to="/team-skills" className="card card-hover" style={{ textDecoration: 'none', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.875rem', border: '1px solid #bbf7d0', backgroundColor: '#f0fdf4' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '10px', backgroundColor: '#dcfce7', color: '#15803d', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Layers size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: '#166534' }}>Team Skill Map</div>
              <div style={{ fontSize: '0.75rem', color: '#16a34a' }}>Domain matrix & gaps</div>
            </div>
          </Link>
        </div>

        {/* Dedicated Role Portals if applicable */}
        {(isRecruiter || isFounder || isCollegeAdmin) && (
          <div style={{
            backgroundColor: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem 1.5rem',
            marginBottom: '2.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div>
              <div style={{ fontWeight: 700, color: 'var(--color-primary-900)', fontSize: '1rem' }}>
                {isRecruiter || isFounder ? 'Recruiter & Hiring Command Center' : 'College Placement Analytics Hub'}
              </div>
              <div style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                {isRecruiter || isFounder ? 'Post open roles, screen applicants with Opportunity Graph AI, and manage talent pipeline.' : 'Track institutional skill-readiness metrics and download student readiness reports.'}
              </div>
            </div>
            <Link
              to={isCollegeAdmin ? '/college' : '/recruiter'}
              className="btn btn-primary btn-sm"
            >
              Open Dedicated Portal &rarr;
            </Link>
          </div>
        )}

        {/* Main Content Layout: 2 Columns */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
          
          {/* Left Column: Top Matched Opportunities & Skill Gaps */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                  Top Matched Opportunities
                </h2>
                <span style={{ fontSize: '0.8125rem', color: 'var(--color-gray-500)' }}>
                  Ranked by 6-signal Opportunity Graph AI™
                </span>
              </div>
              <Link to="/opportunities" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                View All &rarr;
              </Link>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <div className="loading-spinner" />
              </div>
            ) : recommendedOpps.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
                <Briefcase size={36} color="#94a3b8" style={{ margin: '0 auto 0.75rem' }} />
                <p style={{ color: 'var(--color-gray-600)', marginBottom: '1rem' }}>
                  No scored opportunities yet. Browse our open directory!
                </p>
                <Link to="/opportunities" className="btn btn-sm btn-primary">
                  Browse Opportunities
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {recommendedOpps.map((item) => (
                  <div key={item.opportunity?.id} className="card card-hover" style={{ padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 700, textTransform: 'uppercase' }}>
                          {item.opportunity?.opportunity_type} &bull; {item.opportunity?.work_mode}
                        </div>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-primary-900)', margin: '0.2rem 0' }}>
                          {item.opportunity?.title}
                        </h3>
                        <div style={{ fontSize: '0.8125rem', color: 'var(--color-gray-600)', marginBottom: '0.5rem' }}>
                          {item.opportunity?.organization?.name} &bull; {item.opportunity?.location}
                        </div>
                        
                        {/* Score explanation highlights */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
                          {(item.reasons || []).slice(0, 2).map((reason, idx) => (
                            <span key={idx} style={{ fontSize: '0.75rem', backgroundColor: '#eff6ff', color: '#1e40af', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                              ✓ {reason}
                            </span>
                          ))}
                        </div>
                      </div>

                      <ScoreMeter score={item.score} size={64} />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-gray-100)' }}>
                      <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#059669' }}>
                        {item.opportunity?.compensation_range || 'Competitive'}
                      </span>
                      <Link to={`/opportunities?id=${item.opportunity?.id}`} className="btn btn-sm btn-primary">
                        View & Apply
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* My Active Applications Tracker */}
            <div style={{ marginTop: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                  Active Applications ({myApplications.length})
                </h2>
                <Link to="/applications" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  Manage All &rarr;
                </Link>
              </div>

              {myApplications.length === 0 ? (
                <div className="card" style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--color-gray-500)', fontSize: '0.875rem' }}>
                  You haven't submitted any applications yet.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {myApplications.map((app) => (
                    <div key={app.id} className="card" style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--color-primary-900)' }}>
                          {app.opportunity?.title}
                        </div>
                        <div style={{ fontSize: '0.8125rem', color: 'var(--color-gray-500)' }}>
                          {app.opportunity?.organization?.name} &bull; Applied {new Date(app.created_at).toLocaleDateString()}
                        </div>
                      </div>
                      <StatusBadge status={app.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Mentors, Roadmap & Co-Founders */}
          <div>
            {/* Active Learning Roadmap */}
            {myRoadmap ? (
              <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', borderTop: '4px solid #2563eb' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <BookOpen size={18} color="#2563eb" />
                    <span style={{ fontSize: '0.8125rem', fontWeight: 700, textTransform: 'uppercase', color: '#2563eb' }}>
                      Current Roadmap
                    </span>
                  </div>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#059669' }}>
                    {myRoadmap.completion_percentage || 0}% Complete
                  </span>
                </div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--color-primary-900)', marginBottom: '0.35rem' }}>
                  Target: {myRoadmap.target_role}
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--color-gray-600)', marginBottom: '1rem' }}>
                  Skill gap: {myRoadmap.gap_skills?.join(', ') || 'Frontend & Backend development'}
                </p>
                <Link to="/roadmap" className="btn btn-outline btn-sm" style={{ width: '100%' }}>
                  View Full Learning Roadmap &rarr;
                </Link>
              </div>
            ) : (
              <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', backgroundColor: '#f8fafc' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <TrendingUp size={22} color="#2563eb" />
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-primary-900)' }}>
                    Analyze Target Skill Gaps
                  </h3>
                </div>
                <p style={{ fontSize: '0.8125rem', color: 'var(--color-gray-600)', marginBottom: '1rem' }}>
                  Targeting AI Engineering, Full Stack, or Product Management? Compare your profile and generate a 1-click tailored roadmap.
                </p>
                <Link to="/skill-gap" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                  Analyze Skill Gap Now
                </Link>
              </div>
            )}

            {/* Recommended Mentors */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                  Recommended Mentors
                </h2>
                <Link to="/directory" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  Alumni Directory &rarr;
                </Link>
              </div>

              {recommendedMentors.length === 0 ? (
                <div className="card" style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--color-gray-500)', fontSize: '0.875rem' }}>
                  No mentor matches found. Explore our directory.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                  {recommendedMentors.map((item, idx) => (
                    <div key={idx} className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                        <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: '#f1f5f9', color: '#1e3a8a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                          {item.mentor?.full_name?.charAt(0) || 'M'}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--color-primary-900)' }}>
                            {item.mentor?.full_name}
                          </div>
                          <div style={{ fontSize: '0.8125rem', color: 'var(--color-gray-500)' }}>
                            {item.mentor?.headline || 'Tech Lead & Mentor'}
                          </div>
                        </div>
                      </div>

                      <Link to={`/generator?mentorName=${encodeURIComponent(item.mentor?.full_name || '')}`} className="btn btn-sm btn-outline">
                        <Send size={13} /> Intro
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Co-Founder Collaboration Projects */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                  Startup Teams & Projects
                </h2>
                <Link to="/teammates" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  Find Teams &rarr;
                </Link>
              </div>

              {teammateProjects.length === 0 ? (
                <div className="card" style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--color-gray-500)', fontSize: '0.875rem' }}>
                  No active teammate listings found.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                  {teammateProjects.map((proj) => (
                    <div key={proj.id} className="card" style={{ padding: '1.25rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-primary-900)' }}>
                          {proj.title}
                        </div>
                        <span className="badge" style={{ fontSize: '0.75rem', backgroundColor: '#fef3c7', color: '#92400e' }}>
                          {proj.stage}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.8125rem', color: 'var(--color-gray-600)', marginBottom: '0.75rem', lineClamp: 2, WebkitLineClamp: 2, overflow: 'hidden' }}>
                        {proj.description}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-500)' }}>
                          Looking for: {proj.roles_needed?.join(', ') || 'Co-Founders'}
                        </span>
                        <Link to="/teammates" className="btn btn-link" style={{ fontSize: '0.8125rem', padding: 0 }}>
                          Details &rarr;
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
