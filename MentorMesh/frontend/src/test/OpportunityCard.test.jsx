
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import OpportunityCard from '../components/OpportunityCard';

describe('OpportunityCard Component', () => {
  const mockOpportunity = {
    id: 101,
    title: 'AI Full Stack Engineer',
    opportunity_type: 'Full-time',
    location: 'Bangalore, India',
    work_mode: 'Hybrid',
    compensation_range: '₹14-22 LPA',
    organization: {
      name: 'NeuralPath AI',
      industry: 'Artificial Intelligence'
    },
    required_skills: ['Python', 'FastAPI', 'React', 'PyTorch']
  };

  const mockScoreBreakdown = {
    score: 87,
    reasons: [
      'Strong Python & FastAPI skill overlap',
      'Direct AI industry interest alignment'
    ],
    matched_skills: ['Python', 'FastAPI', 'React'],
    missing_skills: ['PyTorch']
  };

  it('renders opportunity title, organization name, and work mode', () => {
    render(
      <OpportunityCard
        opportunity={mockOpportunity}
        scoreBreakdown={mockScoreBreakdown}
      />
    );

    expect(screen.getByText('AI Full Stack Engineer')).toBeInTheDocument();
    expect(screen.getByText(/NeuralPath AI/)).toBeInTheDocument();
    expect(screen.getByText(/Hybrid/)).toBeInTheDocument();
    expect(screen.getByText('₹14-22 LPA')).toBeInTheDocument();
  });

  it('renders match score meter with 87%', () => {
    render(
      <OpportunityCard
        opportunity={mockOpportunity}
        scoreBreakdown={mockScoreBreakdown}
      />
    );

    expect(screen.getByText('87%')).toBeInTheDocument();
    expect(screen.getByText(/Strong Python & FastAPI/)).toBeInTheDocument();
  });

  it('triggers onApply callback when Apply button is clicked', () => {
    const handleApply = vi.fn();

    render(
      <OpportunityCard
        opportunity={mockOpportunity}
        onApply={handleApply}
      />
    );

    const applyBtn = screen.getByRole('button', {
      name: /Apply Now/i
    });

    fireEvent.click(applyBtn);

    expect(handleApply).toHaveBeenCalledWith(mockOpportunity);
  });

  it('triggers onSave callback when Save button is clicked', () => {
    const handleSave = vi.fn();

    render(
      <OpportunityCard
        opportunity={mockOpportunity}
        isSaved={false}
        onSave={handleSave}
      />
    );

    const saveBtn = screen.getByRole('button', {
      name: /Save/i
    });

    fireEvent.click(saveBtn);

    expect(handleSave).toHaveBeenCalledWith(mockOpportunity.id);
  });

  it('renders all required skills', () => {
    render(
      <OpportunityCard
        opportunity={mockOpportunity}
        scoreBreakdown={mockScoreBreakdown}
      />
    );

    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('FastAPI')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('PyTorch')).toBeInTheDocument();
  });

  it('shows the Featured label for a featured opportunity', () => {
    const featuredOpportunity = {
      ...mockOpportunity,
      is_featured: true
    };

    render(
      <OpportunityCard
        opportunity={featuredOpportunity}
        scoreBreakdown={mockScoreBreakdown}
      />
    );

    expect(screen.getByText('FEATURED')).toBeInTheDocument();
  });

  it('calls onSave with the opportunity ID when Save is clicked', () => {
    const handleSave = vi.fn();

    render(
      <OpportunityCard
        opportunity={mockOpportunity}
        isSaved={false}
        onSave={handleSave}
      />
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Save/i })
    );

    expect(handleSave).toHaveBeenCalledTimes(1);
    expect(handleSave).toHaveBeenCalledWith(mockOpportunity.id);
  });
});
