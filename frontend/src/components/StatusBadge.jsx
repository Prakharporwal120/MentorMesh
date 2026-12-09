
import React from 'react';
import {
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles
} from 'lucide-react';

export default function StatusBadge({ status, type = 'status' }) {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    padding: '6px 11px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 600,
    lineHeight: 1.4,
    whiteSpace: 'nowrap',
    border: '1px solid transparent',
    transition: 'all 0.2s ease'
  };

  const badgeStyles = {
    accepted: {
      backgroundColor: '#dcfce7',
      color: '#166534',
      borderColor: '#bbf7d0'
    },
    rejected: {
      backgroundColor: '#fee2e2',
      color: '#991b1b',
      borderColor: '#fecaca'
    },
    pending: {
      backgroundColor: '#fef3c7',
      color: '#92400e',
      borderColor: '#fde68a'
    },
    available: {
      backgroundColor: '#d1fae5',
      color: '#065f46',
      borderColor: '#a7f3d0'
    },
    unavailable: {
      backgroundColor: '#f1f5f9',
      color: '#475569',
      borderColor: '#e2e8f0'
    }
  };

  if (type === 'availability') {
    if (status) {
      return (
        <span style={{ ...baseStyle, ...badgeStyles.available }}>
          <Sparkles size={13} />
          Open for Mentorship
        </span>
      );
    }

    return (
      <span style={{ ...baseStyle, ...badgeStyles.unavailable }}>
        <Clock size={13} />
        Unavailable
      </span>
    );
  }

  const normalizedStatus = (status || '').toLowerCase();

  if (normalizedStatus === 'accepted') {
    return (
      <span style={{ ...baseStyle, ...badgeStyles.accepted }}>
        <CheckCircle2 size={14} />
        Accepted
      </span>
    );
  }

  if (normalizedStatus === 'rejected') {
    return (
      <span style={{ ...baseStyle, ...badgeStyles.rejected }}>
        <XCircle size={14} />
        Closed / Declined
      </span>
    );
  }

  return (
    <span style={{ ...baseStyle, ...badgeStyles.pending }}>
      <Clock size={14} />
      Pending Review
    </span>
  );
}
