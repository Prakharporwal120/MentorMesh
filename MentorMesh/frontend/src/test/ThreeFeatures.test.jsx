import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TrustBadge from '../components/TrustBadge';
import ReportModal from '../components/ReportModal';

describe('Feature 1: Trust & Safety Layer - TrustBadge Component', () => {
  it('renders gold verified partner badge properly', () => {
    render(<TrustBadge isVerified={true} badge="gold_verified" trustScore={95} />);
    expect(screen.getByText('Gold Verified Partner')).toBeInTheDocument();
    expect(screen.getByText('🛡️ 95%')).toBeInTheDocument();
  });

  it('renders silver verified member badge properly', () => {
    render(<TrustBadge isVerified={true} badge="silver_verified" trustScore={80} />);
    expect(screen.getByText('Verified Member')).toBeInTheDocument();
    expect(screen.getByText('🛡️ 80%')).toBeInTheDocument();
  });

  it('renders flagged warning badge for suspicious accounts', () => {
    render(<TrustBadge isVerified={false} badge="flagged" trustScore={30} />);
    expect(screen.getByText('Under Moderation Review')).toBeInTheDocument();
    expect(screen.getByText('🛡️ 30%')).toBeInTheDocument();
  });
});

describe('Feature 2: Trust & Safety Layer - ReportModal Component', () => {
  it('renders report modal with category options when open', () => {
    render(
      <ReportModal
        isOpen={true}
        onClose={vi.fn()}
        targetType="opportunity"
        targetId={101}
        targetTitle="Full Stack Intern"
      />
    );

    expect(screen.getByText('Report to Trust & Safety')).toBeInTheDocument();
    expect(screen.getByText(/Target: Full Stack Intern/)).toBeInTheDocument();
    expect(screen.getByText('Upfront Fee / Payment Required Scam')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /File Report/i })).toBeInTheDocument();
  });

  it('does not render when isOpen is false', () => {
    const { container } = render(
      <ReportModal
        isOpen={false}
        onClose={vi.fn()}
        targetType="opportunity"
        targetId={101}
      />
    );
    expect(container).toBeEmptyDOMElement();
  });
});
