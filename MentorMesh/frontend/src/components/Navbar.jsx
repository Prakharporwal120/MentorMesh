import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import DemoRoleSwitcher from './DemoRoleSwitcher';
import { 
  Sparkles, 
  Network, 
  Briefcase, 
  Users, 
  Rocket, 
  CheckSquare, 
  Bell, 
  User, 
  LogOut, 
  Menu, 
  X, 
  LayoutDashboard,
  Building2,
  FolderGit2,
  Award,
  Layers,
  Bot
} from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, isRecruiter, isFounder, isCollegeAdmin, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (isAuthenticated) {
      api.notifications.getUnreadCount()
        .then(res => setUnreadCount(res.unread_count))
        .catch(() => {});
    }
  }, [isAuthenticated, location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <DemoRoleSwitcher />
      <header style={{
        backgroundColor: 'var(--color-primary-900)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '4.25rem'
        }}>
          {/* Brand Logo */}
          <Link to="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            textDecoration: 'none',
            color: 'var(--color-white)'
          }}>
            <div style={{
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, #2563eb, #0ea5e9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 10px rgba(37, 99, 235, 0.5)'
            }}>
              <Network size={22} color="#ffffff" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                MentorMesh <span style={{ color: '#38bdf8' }}>AI</span>
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--color-primary-400)', fontWeight: 500, letterSpacing: '0.04em' }}>
                Opportunity Intelligence Ecosystem
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav style={{ display: 'none', alignItems: 'center', gap: '1.25rem' }} className="desktop-nav">
            <Link
              to="/opportunities"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: isActive('/opportunities') ? 'var(--color-white)' : 'var(--color-gray-300)',
                fontWeight: isActive('/opportunities') ? 600 : 500,
                fontSize: '0.9rem'
              }}
            >
              <Briefcase size={15} /> Opportunities
            </Link>

            <Link
              to="/graph"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: isActive('/graph') ? '#38bdf8' : 'var(--color-gray-300)',
                fontWeight: isActive('/graph') ? 700 : 500,
                fontSize: '0.9rem'
              }}
            >
              <Network size={15} color="#38bdf8" /> Opportunity Graph
            </Link>

            <Link
              to="/teammates"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: isActive('/teammates') ? 'var(--color-white)' : 'var(--color-gray-300)',
                fontWeight: isActive('/teammates') ? 600 : 500,
                fontSize: '0.9rem'
              }}
            >
              <Users size={15} /> Teammates
            </Link>

            <Link
              to="/career-chat"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: isActive('/career-chat') ? '#38bdf8' : 'var(--color-gray-300)',
                fontWeight: isActive('/career-chat') ? 700 : 500,
                fontSize: '0.9rem'
              }}
            >
              <Bot size={15} color="#38bdf8" /> Career Chat
            </Link>

            <Link
              to="/team-skills"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: isActive('/team-skills') ? 'var(--color-white)' : 'var(--color-gray-300)',
                fontWeight: isActive('/team-skills') ? 600 : 500,
                fontSize: '0.9rem'
              }}
            >
              <Layers size={15} /> Team Skills
            </Link>

            <Link
              to="/directory"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: isActive('/directory') ? 'var(--color-white)' : 'var(--color-gray-300)',
                fontWeight: isActive('/directory') ? 600 : 500,
                fontSize: '0.9rem'
              }}
            >
              <Sparkles size={15} /> Mentors
            </Link>

            <Link
              to="/startup-lab"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: isActive('/startup-lab') ? 'var(--color-white)' : 'var(--color-gray-300)',
                fontWeight: isActive('/startup-lab') ? 600 : 500,
                fontSize: '0.9rem'
              }}
            >
              <Rocket size={15} /> Startup Lab
            </Link>

            <Link
              to="/pricing"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: isActive('/pricing') ? 'var(--color-white)' : 'var(--color-gray-300)',
                fontWeight: isActive('/pricing') ? 600 : 500,
                fontSize: '0.9rem'
              }}
            >
              Pricing
            </Link>
          </nav>

          {/* User Status / Actions */}
          <div style={{ display: 'none', alignItems: 'center', gap: '0.85rem' }} className="desktop-nav">
            {isAuthenticated ? (
              <>
                {/* Notification Bell */}
                <Link
                  to="/notifications"
                  style={{
                    position: 'relative',
                    color: 'var(--color-gray-300)',
                    padding: '0.4rem',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  title="Notifications"
                >
                  <Bell size={18} />
                  {unreadCount > 0 && (
                    <span style={{
                      position: 'absolute',
                      top: '0',
                      right: '0',
                      backgroundColor: '#ef4444',
                      color: '#ffffff',
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {unreadCount}
                    </span>
                  )}
                </Link>

                {/* Dashboard button */}
                <Link
                  to="/dashboard"
                  className="btn btn-primary"
                  style={{
                    backgroundColor: 'rgba(37, 99, 235, 0.2)',
                    borderColor: 'rgba(37, 99, 235, 0.4)',
                    color: '#93c5fd',
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.85rem'
                  }}
                >
                  <LayoutDashboard size={15} /> Dashboard
                </Link>

                {/* Role specific quick hubs */}
                {(isRecruiter || isFounder || isAdmin) && (
                  <Link
                    to="/recruiter"
                    style={{
                      color: '#cbd5e1',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Building2 size={14} /> Hiring Hub
                  </Link>
                )}

                {(isCollegeAdmin || isAdmin) && (
                  <Link
                    to="/college"
                    style={{
                      color: '#cbd5e1',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Award size={14} /> College Placement
                  </Link>
                )}

                {/* Profile Link */}
                <Link
                  to="/profile"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                    color: 'var(--color-white)',
                    padding: '0.35rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    fontSize: '0.82rem',
                    fontWeight: 600
                  }}
                >
                  <User size={14} />
                  <span>{user.full_name.split(' ')[0]}</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-gray-400)',
                    cursor: 'pointer',
                    padding: '0.4rem',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  title="Log out"
                >
                  <LogOut size={16} />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  style={{
                    color: 'var(--color-gray-200)',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    padding: '0.5rem 0.75rem'
                  }}
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="btn btn-primary"
                  style={{
                    backgroundColor: 'var(--color-primary-600)',
                    borderColor: 'var(--color-primary-600)',
                    fontSize: '0.875rem',
                    padding: '0.5rem 1rem'
                  }}
                >
                  Get Started Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'flex',
              background: 'none',
              border: 'none',
              color: 'var(--color-white)',
              cursor: 'pointer',
              padding: '0.5rem'
            }}
            className="mobile-toggle"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div style={{
            backgroundColor: 'var(--color-primary-950)',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <Link to="/opportunities" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff' }}>Opportunities</Link>
            <Link to="/graph" onClick={() => setMobileMenuOpen(false)} style={{ color: '#38bdf8' }}>Opportunity Graph AI</Link>
            <Link to="/career-chat" onClick={() => setMobileMenuOpen(false)} style={{ color: '#38bdf8' }}>AI Career Chat</Link>
            <Link to="/team-skills" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff' }}>Team Skill Map</Link>
            <Link to="/teammates" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff' }}>Teammate Finder</Link>
            <Link to="/directory" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff' }}>Mentorship Network</Link>
            <Link to="/startup-lab" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff' }}>Startup Lab</Link>
            <Link to="/pricing" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff' }}>Pricing</Link>
            <Link to="/features" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff' }}>Features</Link>

            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} style={{ color: '#93c5fd', fontWeight: 700 }}>Dashboard</Link>
                  <Link to="/profile" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff' }}>My Profile</Link>
                  <Link to="/applications" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff' }}>My Applications</Link>
                  <Link to="/skill-gap" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ffffff' }}>Skill-Gap & Roadmap</Link>
                  <button onClick={handleLogout} className="btn btn-outline" style={{ color: '#ffffff', borderColor: '#475569' }}>Log Out</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="btn btn-outline" style={{ color: '#ffffff', borderColor: '#475569' }}>Log In</Link>
                  <Link to="/signup" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <style>{`
        @media (min-width: 900px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
