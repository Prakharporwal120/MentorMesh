import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, X, Send } from 'lucide-react';
import { api } from '../services/api';

export default function ReportModal({
  isOpen,
  onClose,
  targetType = 'opportunity',
  targetId,
  targetTitle = 'Listing'
}) {
  const [reason, setReason] = useState('scam_fee');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  if (!isOpen) return null;

  const handleDescriptionChange = async (e) => {
    const val = e.target.value;
    setDescription(val);
    if (val.length > 15) {
      try {
        const scan = await api.trustSafety.scanContent(val);
        setScanResult(scan);
      } catch {
        // quiet ignore live scan failure
      }
    } else {
      setScanResult(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) {
      setErrorMsg('Please describe why you are reporting this content.');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg(null);
      await api.trustSafety.submitReport({
        target_type: targetType,
        target_id: targetId,
        reason,
        description: description.trim()
      });
      setSuccessMsg('Your report has been submitted to MentorMesh Trust & Safety. Our moderation team has flagged this listing.');
      setTimeout(() => {
        setSuccessMsg(null);
        setDescription('');
        onClose();
      }, 2200);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to submit report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-xl, 16px)',
        width: '100%',
        maxWidth: '520px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        border: '1px solid #e2e8f0',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          backgroundColor: '#fef2f2',
          borderBottom: '1px solid #fee2e2',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: '#fee2e2',
              color: '#dc2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <ShieldAlert size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#991b1b', margin: 0 }}>
                Report to Trust & Safety
              </h3>
              <p style={{ fontSize: '0.75rem', color: '#b91c1c', margin: 0 }}>
                Target: {targetTitle} ({targetType})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '0.25rem'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '1.5rem' }}>
          {successMsg ? (
            <div style={{
              textAlign: 'center',
              padding: '1.5rem 0',
              color: '#15803d'
            }}>
              <CheckCircle2 size={48} style={{ margin: '0 auto 0.75rem', color: '#16a34a' }} />
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Report Received</h4>
              <p style={{ fontSize: '0.875rem', color: '#4b5563' }}>{successMsg}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {errorMsg && (
                <div style={{
                  padding: '0.75rem 1rem',
                  backgroundColor: '#fef2f2',
                  border: '1px solid #fecaca',
                  borderRadius: '8px',
                  color: '#991b1b',
                  fontSize: '0.85rem'
                }}>
                  {errorMsg}
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                  Violation Category
                </label>
                <select
                  className="select"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  style={{ width: '100%', fontSize: '0.875rem' }}
                >
                  <option value="scam_fee">Upfront Fee / Payment Required Scam</option>
                  <option value="misleading">Misleading Description or Fake Role</option>
                  <option value="harassment">Harassment or Inappropriate Behavior</option>
                  <option value="spam">Spam / Unsolicited Promotion</option>
                  <option value="other">Other Community Rule Violation</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                  Description & Evidence
                </label>
                <textarea
                  className="input"
                  rows={4}
                  value={description}
                  onChange={handleDescriptionChange}
                  placeholder="Provide context, details, or quotes that indicate scamming, charging fees, or misleading promises..."
                  style={{ width: '100%', fontSize: '0.875rem', resize: 'vertical' }}
                  required
                />
              </div>

              {/* Real-time automated scam detector banner */}
              {scanResult && scanResult.is_flagged && (
                <div style={{
                  backgroundColor: '#fffbeb',
                  border: '1px solid #fde68a',
                  borderRadius: '8px',
                  padding: '0.75rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  fontSize: '0.8rem',
                  color: '#92400e'
                }}>
                  <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px', color: '#d97706' }} />
                  <div>
                    <span style={{ fontWeight: 700 }}>Scam Scanner Triggered: </span>
                    Suspicious pattern detected ({scanResult.flagged_terms.join(', ')}). MentorMesh prohibits all upfront payment demands.
                  </div>
                </div>
              )}

              <div style={{
                fontSize: '0.75rem',
                color: '#64748b',
                lineHeight: 1.4,
                backgroundColor: '#f8fafc',
                padding: '0.65rem 0.85rem',
                borderRadius: '8px'
              }}>
                🔒 MentorMesh maintains a Zero-Tolerance policy for upfront training fees, deposits, or identity phishing. False reports are also reviewed.
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn btn-outline"
                  style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary"
                  style={{
                    backgroundColor: '#dc2626',
                    borderColor: '#dc2626',
                    fontSize: '0.85rem',
                    padding: '0.5rem 1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <Send size={14} />
                  {submitting ? 'Submitting...' : 'File Report'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
