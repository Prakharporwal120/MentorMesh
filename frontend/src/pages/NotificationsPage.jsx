import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bell, 
  CheckCheck, 
  Briefcase, 
  Users, 
  MessageSquare, 
  Lightbulb, 
  ExternalLink, 
  Check, 
  BellOff
} from 'lucide-react';
import { api } from '../services/api';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const data = await api.notifications.getAll();
      setNotifications(data);
    } catch (err) {
      console.error('Failed to load notifications', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await api.notifications.markRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch (err) {
      console.error('Failed to mark read', err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.notifications.markAllRead();
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
    } catch (err) {
      console.error('Failed to mark all read', err);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'opportunity':
        return <Briefcase size={20} color="#2563eb" />;
      case 'mentorship':
        return <Users size={20} color="#7c3aed" />;
      case 'application':
        return <MessageSquare size={20} color="#059669" />;
      case 'collaboration':
        return <Lightbulb size={20} color="#d97706" />;
      default:
        return <Bell size={20} color="#475569" />;
    }
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div style={{ padding: '2.5rem 0 4rem' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
              <h1 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--color-primary-900)' }}>
                Notifications
              </h1>
              {unreadCount > 0 && (
                <span className="badge" style={{ backgroundColor: '#fee2e2', color: '#991b1b', fontWeight: 700 }}>
                  {unreadCount} Unread
                </span>
              )}
            </div>
            <p style={{ color: 'var(--color-gray-600)', fontSize: '0.9375rem' }}>
              Stay updated on matched opportunities, mentorship requests, applications, and team invites.
            </p>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="btn btn-outline"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}
            >
              <CheckCheck size={16} /> Mark All as Read
            </button>
          )}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <div className="loading-spinner" />
          </div>
        ) : notifications.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <BellOff size={48} color="#94a3b8" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.5rem' }}>
              All Caught Up!
            </h3>
            <p style={{ color: 'var(--color-gray-500)', fontSize: '0.9375rem', maxWidth: '420px', margin: '0 auto 1.5rem' }}>
              You don't have any notifications right now. Check back as new opportunity matches and team invites arrive.
            </p>
            <Link to="/opportunities" className="btn btn-primary">
              Explore Opportunities
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className="card"
                style={{
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1.25rem',
                  backgroundColor: notif.is_read ? '#ffffff' : '#f8fafc',
                  borderLeft: notif.is_read ? '1px solid var(--color-gray-200)' : '4px solid #2563eb',
                  transition: 'background-color 0.2s ease'
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: '#f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {getIcon(notif.type)}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                    <div style={{ fontWeight: notif.is_read ? 600 : 700, fontSize: '0.9375rem', color: 'var(--color-primary-900)' }}>
                      {notif.title}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)', whiteSpace: 'nowrap', marginLeft: '0.5rem' }}>
                      {new Date(notif.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)', marginBottom: '0.75rem', lineHeight: 1.5 }}>
                    {notif.message}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {notif.link_url && (
                      <Link
                        to={notif.link_url}
                        className="btn btn-link"
                        style={{ fontSize: '0.8125rem', padding: 0, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                      >
                        View Details <ExternalLink size={12} />
                      </Link>
                    )}

                    {!notif.is_read && (
                      <button
                        onClick={() => handleMarkRead(notif.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--color-gray-500)',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          padding: 0
                        }}
                      >
                        <Check size={12} /> Mark as read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
