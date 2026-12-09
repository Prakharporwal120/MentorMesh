import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Trash2, 
  User, 
  Compass, 
  Briefcase, 
  Target, 
  Code2, 
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Lightbulb
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CareerChatPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const messagesEndRef = useRef(null);

  const starterPrompts = [
    "Analyze my profile and tell me my biggest career strengths and skill gaps.",
    "Give me a targeted 30-day study roadmap to land high-paying tech internships.",
    "How can I turn my current coursework and side projects into a standout portfolio?",
    "What are top behavioral and technical interview questions for junior engineers?",
    "Should I join an early-stage startup or apply for large corporate graduate programs?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    loadChatHistory();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const loadChatHistory = async () => {
    try {
      setHistoryLoading(true);
      const res = await api.careerChat.getHistory();
      if (res && res.messages && res.messages.length > 0) {
        setMessages(res.messages);
      } else {
        // Initial assistant greeting
        setMessages([
          {
            role: 'assistant',
            message: `Hello ${user?.full_name ? user.full_name.split(' ')[0] : 'there'}! 👋 I am your MentorMesh AI Career Advisor.\n\nI have analyzed your profile, verified skills, and background. How can I help you accelerate your career trajectory today? Ask me anything about skill gaps, portfolio reviews, interview prep, or startup team formation!`,
            created_at: new Date().toISOString()
          }
        ]);
      }
    } catch (err) {
      console.error('Failed to load chat history:', err);
      setMessages([
        {
          role: 'assistant',
          message: `Hello ${user?.full_name ? user.full_name.split(' ')[0] : 'there'}! 👋 I am your MentorMesh AI Career Advisor. Ask me anything about your career progression, skill roadmaps, or interview prep.`,
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setHistoryLoading(false);
    }
  };

  const handleSend = async (textToSend) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || loading) return;

    const userMsg = {
      role: 'user',
      message: text.trim(),
      created_at: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      const response = await api.careerChat.sendMessage({
        message: text.trim(),
        session_id: 'default'
      });

      const assistantMsg = {
        role: 'assistant',
        message: response.reply,
        created_at: response.created_at || new Date().toISOString()
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          message: `⚠️ I encountered a temporary advisory issue: ${err.message || 'Connection lost'}. Please try again or rephrase your question.`,
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    if (!window.confirm('Clear your AI Career Chat conversation history?')) return;
    try {
      await api.careerChat.clearHistory();
      setMessages([
        {
          role: 'assistant',
          message: `Session cleared. Ready for your next career consultation! What would you like to explore?`,
          created_at: new Date().toISOString()
        }
      ]);
    } catch (err) {
      console.error('Clear history error:', err);
    }
  };

  const renderFormattedMessage = (msgText) => {
    // Basic markdown-like formatting for bullet points and headers
    const lines = msgText.split('\n');
    return (
      <div style={{ lineHeight: 1.6, fontSize: '0.925rem' }}>
        {lines.map((line, i) => {
          if (line.startsWith('### ')) {
            return <h4 key={i} style={{ fontWeight: 800, margin: '0.6rem 0 0.2rem', color: '#0f172a' }}>{line.replace('### ', '')}</h4>;
          }
          if (line.startsWith('## ')) {
            return <h3 key={i} style={{ fontWeight: 800, margin: '0.8rem 0 0.3rem', color: '#0f172a' }}>{line.replace('## ', '')}</h3>;
          }
          if (line.startsWith('- ') || line.startsWith('* ')) {
            return (
              <div key={i} style={{ display: 'flex', gap: '0.4rem', margin: '0.25rem 0 0.25rem 0.5rem' }}>
                <span style={{ color: '#2563eb', fontWeight: 800 }}>•</span>
                <span>{line.substring(2)}</span>
              </div>
            );
          }
          if (line.trim() === '') {
            return <div key={i} style={{ height: '0.5rem' }} />;
          }
          return <p key={i} style={{ margin: '0.25rem 0' }}>{line}</p>;
        })}
      </div>
    );
  };

  return (
    <div style={{ padding: '2rem 0 3.5rem', minHeight: 'calc(100vh - 70px)', backgroundColor: 'var(--color-gray-50, #f8fafc)' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem',
          backgroundColor: '#ffffff',
          padding: '1.25rem 1.75rem',
          borderRadius: 'var(--radius-xl, 16px)',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 4px rgba(0,0,0,0.03)'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="badge" style={{ backgroundColor: '#eff6ff', color: '#1d4ed8', fontWeight: 700 }}>
                <Sparkles size={13} style={{ display: 'inline', marginRight: '4px' }} /> Context-Aware AI Engine
              </span>
              <span className="badge" style={{ backgroundColor: '#ecfdf5', color: '#065f46', fontWeight: 700 }}>
                <ShieldCheck size={13} style={{ display: 'inline', marginRight: '4px' }} /> Profile-Grounded
              </span>
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-primary-900)', margin: 0 }}>
              MentorMesh AI Career Chat
            </h1>
            <p style={{ color: 'var(--color-gray-600)', fontSize: '0.875rem', margin: '0.2rem 0 0' }}>
              Personalized advisory trained on startup hiring requirements, college placements, and real-world skill roadmaps.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              onClick={handleClearHistory}
              className="btn btn-outline"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.825rem',
                padding: '0.45rem 0.85rem',
                color: '#64748b',
                borderColor: '#cbd5e1'
              }}
              title="Reset conversation"
            >
              <Trash2 size={15} /> Clear Chat
            </button>
          </div>
        </div>

        {/* Chat Card Box */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-xl, 16px)',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          height: '620px',
          overflow: 'hidden'
        }}>
          {/* Chat Messages Body */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}>
            {historyLoading ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                <RefreshCw size={24} className="spin" style={{ margin: '0 auto 0.5rem' }} />
                <p style={{ fontSize: '0.875rem' }}>Loading your personalized career chat history...</p>
              </div>
            ) : (
              messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: '0.75rem',
                      alignItems: 'flex-start',
                      alignSelf: isUser ? 'flex-end' : 'flex-start',
                      maxWidth: isUser ? '75%' : '85%'
                    }}
                  >
                    {!isUser && (
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: '#2563eb',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 2px 8px rgba(37,99,235,0.3)'
                      }}>
                        <Bot size={20} />
                      </div>
                    )}

                    <div style={{
                      backgroundColor: isUser ? 'var(--color-primary-600, #2563eb)' : '#f8fafc',
                      color: isUser ? '#ffffff' : '#1e293b',
                      padding: '1rem 1.25rem',
                      borderRadius: isUser ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                      border: isUser ? 'none' : '1px solid #e2e8f0',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
                    }}>
                      {!isUser ? renderFormattedMessage(msg.message) : (
                        <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.5, fontSize: '0.925rem' }}>
                          {msg.message}
                        </div>
                      )}

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: '0.5rem',
                        fontSize: '0.7rem',
                        opacity: 0.75
                      }}>
                        <span>{isUser ? 'You' : 'MentorMesh Advisor'}</span>
                        {msg.created_at && (
                          <span>{new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        )}
                      </div>
                    </div>

                    {isUser && (
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: '#e2e8f0',
                        color: '#475569',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <User size={18} />
                      </div>
                    )}
                  </div>
                );
              })
            )}

            {loading && (
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Bot size={20} />
                </div>
                <div style={{
                  backgroundColor: '#f1f5f9',
                  padding: '0.75rem 1.25rem',
                  borderRadius: '16px 16px 16px 2px',
                  color: '#475569',
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Sparkles size={15} className="spin" color="#2563eb" />
                  <span>Synthesizing guidance grounded in your profile...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Starter Prompts Carousel / Pills */}
          {messages.length <= 2 && (
            <div style={{
              padding: '0.75rem 1.25rem',
              backgroundColor: '#f8fafc',
              borderTop: '1px solid #f1f5f9',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              overflowX: 'auto',
              whiteSpace: 'nowrap'
            }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Lightbulb size={13} color="#f59e0b" /> Prompts:
              </span>
              {starterPrompts.map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '9999px',
                    padding: '0.35rem 0.75rem',
                    fontSize: '0.75rem',
                    color: '#334155',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#2563eb';
                    e.currentTarget.style.color = '#2563eb';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#cbd5e1';
                    e.currentTarget.style.color = '#334155';
                  }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Message Input Bar */}
          <div style={{
            padding: '1rem 1.25rem',
            borderTop: '1px solid #e2e8f0',
            backgroundColor: '#ffffff'
          }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}
            >
              <input
                type="text"
                className="input"
                placeholder="Ask MentorMesh AI about jobs, roadmap gaps, interview questions, or startup ideas..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                disabled={loading}
                style={{
                  flex: 1,
                  padding: '0.75rem 1rem',
                  fontSize: '0.9rem',
                  borderRadius: 'var(--radius-lg, 12px)'
                }}
              />
              <button
                type="submit"
                disabled={loading || !inputMessage.trim()}
                className="btn btn-primary"
                style={{
                  padding: '0.75rem 1.25rem',
                  borderRadius: 'var(--radius-lg, 12px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 700
                }}
              >
                <Send size={16} />
                <span>Send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
