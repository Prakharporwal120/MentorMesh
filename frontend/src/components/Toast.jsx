
import React from 'react';
import { CheckCircle2, AlertCircle, X, Info } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  const styles = {
    success: {
      background: '#ecfdf5',
      color: '#065f46',
      border: '#a7f3d0',
      iconColor: '#059669',
      Icon: CheckCircle2
    },
    error: {
      background: '#fef2f2',
      color: '#991b1b',
      border: '#fecaca',
      iconColor: '#dc2626',
      Icon: AlertCircle
    },
    warning: {
      background: '#fffbeb',
      color: '#92400e',
      border: '#fde68a',
      iconColor: '#d97706',
      Icon: AlertCircle
    },
    info: {
      background: '#eff6ff',
      color: '#1e40af',
      border: '#bfdbfe',
      iconColor: '#2563eb',
      Icon: Info
    }
  };

  const currentStyle = styles[type] || styles.success;
  const Icon = currentStyle.Icon;

  return (
    <div
      className="toast"
      role={type === 'error' ? 'alert' : 'status'}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px 16px',
        borderRadius: '12px',
        border: `1px solid ${currentStyle.border}`,
        background: currentStyle.background,
        color: currentStyle.color,
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.10)',
        fontSize: '14px',
        fontWeight: 500,
        maxWidth: '420px',
        width: 'fit-content'
      }}
    >
      <Icon
        size={19}
        color={currentStyle.iconColor}
        style={{ flexShrink: 0 }}
      />

      <span style={{ flex: 1 }}>{message}</span>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close message"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'transparent',
            border: 'none',
            color: currentStyle.color,
            cursor: 'pointer',
            padding: '4px',
            borderRadius: '6px',
            flexShrink: 0
          }}
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}
