import React from 'react';
import { ShieldCheck, ShieldAlert, Award, CheckCircle2 } from 'lucide-react';

export default function TrustBadge({ 
  isVerified = false, 
  badge = 'unverified', 
  trustScore = null, 
  size = 'sm', 
  showScore = true 
}) {
  const getBadgeConfig = () => {
    switch (badge) {
      case 'gold_verified':
        return {
          label: 'Gold Verified Partner',
          bg: 'linear-gradient(135deg, #fef3c7, #fde68a)',
          color: '#92400e',
          borderColor: '#f59e0b',
          icon: Award
        };
      case 'silver_verified':
        return {
          label: 'Verified Member',
          bg: '#e0f2fe',
          color: '#0369a1',
          borderColor: '#38bdf8',
          icon: ShieldCheck
        };
      case 'flagged':
        return {
          label: 'Under Moderation Review',
          bg: '#fee2e2',
          color: '#991b1b',
          borderColor: '#f87171',
          icon: ShieldAlert
        };
      default:
        if (isVerified) {
          return {
            label: 'Verified',
            bg: '#ecfdf5',
            color: '#065f46',
            borderColor: '#34d399',
            icon: CheckCircle2
          };
        }
        return null;
    }
  };

  const config = getBadgeConfig();

  const getScoreColor = (score) => {
    if (score >= 80) return { bg: '#ecfdf5', text: '#059669', border: '#a7f3d0' };
    if (score >= 60) return { bg: '#eff6ff', text: '#2563eb', border: '#bfdbfe' };
    if (score >= 40) return { bg: '#fffbeb', text: '#d97706', border: '#fde68a' };
    return { bg: '#fef2f2', text: '#dc2626', border: '#fecaca' };
  };

  if (!config && (trustScore === null || trustScore === undefined)) {
    return null;
  }

  const isSmall = size === 'sm';
  const IconComponent = config?.icon || ShieldCheck;

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
      {config && (
        <span
          title={config.label}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: isSmall ? '0.25rem' : '0.4rem',
            background: config.bg,
            color: config.color,
            border: `1px solid ${config.borderColor}`,
            padding: isSmall ? '0.15rem 0.45rem' : '0.25rem 0.65rem',
            borderRadius: '9999px',
            fontSize: isSmall ? '0.7rem' : '0.8rem',
            fontWeight: 700,
            letterSpacing: '0.02em',
            boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
          }}
        >
          <IconComponent size={isSmall ? 12 : 15} />
          <span>{config.label}</span>
        </span>
      )}

      {showScore && trustScore !== null && trustScore !== undefined && (
        <span
          title={`Trust & Safety Score: ${trustScore}/100`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.2rem',
            backgroundColor: getScoreColor(trustScore).bg,
            color: getScoreColor(trustScore).text,
            border: `1px solid ${getScoreColor(trustScore).border}`,
            padding: isSmall ? '0.15rem 0.45rem' : '0.25rem 0.6rem',
            borderRadius: '9999px',
            fontSize: isSmall ? '0.7rem' : '0.775rem',
            fontWeight: 800
          }}
        >
          🛡️ {trustScore}%
        </span>
      )}
    </div>
  );
}
