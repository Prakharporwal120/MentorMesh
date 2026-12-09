import React, { useState } from 'react';
import { Bookmark, MapPin, Briefcase, DollarSign, Calendar, Sparkles, CheckCircle2, Flag } from 'lucide-react';
import ScoreMeter from './ScoreMeter';
import TrustBadge from './TrustBadge';
import ReportModal from './ReportModal';

export default function OpportunityCard({ opportunity, matchScore, scoreBreakdown, onSelect, onApply, onSaveToggle, onSave, isSaved }) {
  const [reportOpen, setReportOpen] = useState(false);
  const opp = opportunity || {};
  const skillsList = Array.isArray(opp.required_skills)
    ? opp.required_skills
    : typeof opp.required_skills === 'string'
    ? opp.required_skills.split(',').map(s => s.trim())
    : [];

  const effectiveScore = scoreBreakdown?.score ?? (typeof matchScore === 'object' ? matchScore?.score : matchScore) ?? opp.match_score;
  const effectiveReasons = scoreBreakdown?.reasons || opp.match_reasons;

  const getTypeBadgeClass = (type) => {
    switch (type) {
      case 'internship': return { bg: '#e0f2fe', color: '#0369a1', label: 'Internship' };
      case 'full_time': return { bg: '#dcfce7', color: '#15803d', label: 'Full-Time' };
      case 'startup_collab': return { bg: '#fef3c7', color: '#b45309', label: 'Startup Collab' };
      case 'hackathon': return { bg: '#f3e8ff', color: '#7e22ce', label: 'Hackathon' };
      case 'freelance': return { bg: '#ffedd5', color: '#c2410c', label: 'Freelance' };
      default: return { bg: '#f1f5f9', color: '#475569', label: type ? type.replace('_', ' ') : 'Role' };
    }
  };

  const badge = getTypeBadgeClass(opp.opportunity_type);

  return (
    <div style={{
      backgroundColor: 'var(--color-white)',
      borderRadius: 'var(--radius-lg)',
      border: opp.is_featured ? '2px solid var(--color-primary-400)' : '1px solid var(--color-gray-200)',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '1rem',
      position: 'relative',
      boxShadow: 'var(--shadow-sm)',
      transition: 'transform var(--transition-fast), box-shadow var(--transition-fast)'
    }}>
      {opp.is_featured && (
        <div style={{
          position: 'absolute',
          top: '-10px',
          left: '1.25rem',
          backgroundColor: 'var(--color-primary-600)',
          color: 'var(--color-white)',
          padding: '0.2rem 0.6rem',
          borderRadius: 'var(--radius-full)',
          fontSize: '0.7rem',
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <Sparkles size={12} /> FEATURED
        </div>
      )}

      <div>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem', marginTop: opp.is_featured ? '0.35rem' : '0' }}>
          <div>
            <span style={{
              display: 'inline-block',
              backgroundColor: badge.bg,
              color: badge.color,
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.25rem 0.65rem',
              borderRadius: 'var(--radius-full)',
              marginBottom: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}>
              {badge.label}
            </span>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.25rem' }}>
              {opp.title}
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-gray-600)' }}>
                {opp.organization_name || opp.organization?.name}
              </div>
              <TrustBadge
                isVerified={opp.is_verified ?? true}
                badge={opp.verification_badge || 'silver_verified'}
                trustScore={opp.trust_score ?? 92}
                size="sm"
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {effectiveScore !== undefined && effectiveScore !== null && (
              <ScoreMeter score={effectiveScore} size={50} strokeWidth={5} />
            )}
            <button
              type="button"
              aria-label="Report"
              onClick={(e) => {
                e.stopPropagation();
                setReportOpen(true);
              }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.4rem',
                borderRadius: 'var(--radius-md)',
                color: 'var(--color-gray-400)',
                transition: 'color var(--transition-fast)'
              }}
              title="Report Scam or Violation"
            >
              <Flag size={17} />
            </button>
            {(onSaveToggle || onSave) && (
              <button
                type="button"
                aria-label="Save"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSaveToggle) onSaveToggle(opp.id);
                  else if (onSave) onSave(opp.id);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '0.4rem',
                  borderRadius: 'var(--radius-md)',
                  color: (isSaved || opp.is_saved) ? 'var(--color-primary-600)' : 'var(--color-gray-400)',
                  transition: 'color var(--transition-fast)'
                }}
                title={(isSaved || opp.is_saved) ? "Remove Bookmark" : "Save Opportunity"}
              >
                <Bookmark size={20} fill={(isSaved || opp.is_saved) ? "currentColor" : "none"} />
              </button>
            )}
          </div>
        </div>

        <p style={{
          fontSize: '0.875rem',
          color: 'var(--color-gray-600)',
          margin: '0.75rem 0',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          lineHeight: 1.5
        }}>
          {opp.description}
        </p>

        {/* Metadata pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', margin: '0.75rem 0', fontSize: '0.8rem', color: 'var(--color-gray-600)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <MapPin size={14} color="var(--color-gray-400)" />
            <span>{opp.location || 'Remote'} ({opp.work_mode})</span>
          </div>
          {(opp.compensation || opp.compensation_range) && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <DollarSign size={14} color="var(--color-gray-400)" />
              <span>{opp.compensation || opp.compensation_range}</span>
            </div>
          )}
          {opp.deadline && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Calendar size={14} color="var(--color-gray-400)" />
              <span>Due: {opp.deadline}</span>
            </div>
          )}
        </div>

        {/* Score reasons highlight if available */}
        {effectiveReasons && effectiveReasons.length > 0 && (
          <div style={{ fontSize: '0.75rem', color: '#1e40af', backgroundColor: '#eff6ff', padding: '0.3rem 0.6rem', borderRadius: '4px', margin: '0.4rem 0' }}>
            ✓ {effectiveReasons[0]}
          </div>
        )}

        {/* Skills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.5rem' }}>
          {skillsList.slice(0, 4).map((s, idx) => (
            <span key={idx} style={{
              backgroundColor: 'var(--color-gray-100)',
              color: 'var(--color-gray-700)',
              fontSize: '0.75rem',
              fontWeight: 500,
              padding: '0.2rem 0.5rem',
              borderRadius: 'var(--radius-sm)'
            }}>
              {s}
            </span>
          ))}
          {skillsList.length > 4 && (
            <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)', alignSelf: 'center' }}>
              +{skillsList.length - 4} more
            </span>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--color-gray-100)', paddingTop: '0.85rem' }}>
        <div>
          {opp.has_applied ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#16a34a', fontSize: '0.8rem', fontWeight: 600 }}>
              <CheckCircle2 size={15} /> Applied
            </span>
          ) : (
            <span style={{ fontSize: '0.75rem', color: 'var(--color-gray-400)' }}>
              Open Application
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            if (onSelect) onSelect(opp);
            if (onApply) onApply(opp);
          }}
          className="btn btn-primary"
          style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
        >
          Apply Now
        </button>
      </div>

      <ReportModal
        isOpen={reportOpen}
        onClose={() => setReportOpen(false)}
        targetType="opportunity"
        targetId={opp.id}
        targetTitle={opp.title}
      />
    </div>
  );
}
