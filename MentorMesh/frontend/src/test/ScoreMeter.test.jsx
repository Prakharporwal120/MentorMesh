import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ScoreMeter from '../components/ScoreMeter';

describe('ScoreMeter Component', () => {
  it('renders score percentage text accurately', () => {
    render(<ScoreMeter score={88} size={80} showLabel={true} />);
    expect(screen.getByText('88%')).toBeInTheDocument();
    expect(screen.getByText('Match')).toBeInTheDocument();
  });

  it('renders custom label when provided', () => {
    render(<ScoreMeter score={95} label="Readiness" />);
    expect(screen.getByText('95%')).toBeInTheDocument();
    expect(screen.getByText('Readiness')).toBeInTheDocument();
  });

  it('handles zero or undefined score gracefully', () => {
    render(<ScoreMeter score={0} />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });
});
