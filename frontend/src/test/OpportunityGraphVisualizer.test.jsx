import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import OpportunityGraphVisualizer from '../components/OpportunityGraphVisualizer';

describe('OpportunityGraphVisualizer Component', () => {
  const mockGraphData = {
    nodes: [
      { id: 'user_1', label: 'Alex Chen', type: 'user' },
      { id: 'skill_python', label: 'Python', type: 'skill' },
      { id: 'opp_1', label: 'AI Engineer', type: 'opportunity' },
      { id: 'mentor_1', label: 'Dr. Elena', type: 'mentor' }
    ],
    edges: [
      { id: 'e1', source: 'user_1', target: 'skill_python', relationship: 'has_skill' },
      { id: 'e2', source: 'opp_1', target: 'skill_python', relationship: 'requires' },
      { id: 'e3', source: 'user_1', target: 'mentor_1', relationship: 'recommended_mentor' }
    ]
  };

  it('renders SVG canvas, filter chips, and node elements', () => {
    const { container } = render(<OpportunityGraphVisualizer graphData={mockGraphData} />);
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
    expect(screen.getByText('Alex Chen')).toBeInTheDocument();
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(screen.getByText('All Connections')).toBeInTheDocument();
  });

  it('invokes onNodeClick callback when a node is clicked', () => {
    const handleClick = vi.fn();
    render(<OpportunityGraphVisualizer graphData={mockGraphData} onNodeClick={handleClick} />);
    const nodeText = screen.getByText('Python');
    fireEvent.click(nodeText);
    expect(handleClick).toHaveBeenCalledWith(expect.objectContaining({ id: 'skill_python' }));
  });

  it('renders successfully with empty nodes array without crashing', () => {
    const { container } = render(<OpportunityGraphVisualizer graphData={{ nodes: [], edges: [] }} />);
    const svgElement = container.querySelector('svg');
    expect(svgElement).toBeInTheDocument();
  });
});
