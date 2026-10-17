import React, { useState, useMemo } from 'react';
import { Sparkles, Network, ArrowRight, UserCheck, Briefcase, GraduationCap, Rocket, Check } from 'lucide-react';

export default function OpportunityGraphVisualizer({ graphData, onNodeClick }) {
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [filterType, setFilterType] = useState('all');

  const { nodes, edges } = graphData || { nodes: [], edges: [] };

  // Calculate layout coordinates in SVG viewbox (800x600)
  const nodePositions = useMemo(() => {
    const pos = {};
    const centerX = 400;
    const centerY = 300;

    // 1. User Root Node in center
    const userNode = nodes.find(n => n.type === 'user');
    if (userNode) {
      pos[userNode.id] = { x: centerX, y: centerY };
    }

    // 2. Skills positioned in an inner circle
    const skillNodes = nodes.filter(n => n.type === 'skill');
    const skillRadius = 130;
    skillNodes.forEach((node, idx) => {
      const angle = (idx / Math.max(1, skillNodes.length)) * 2 * Math.PI - Math.PI / 2;
      pos[node.id] = {
        x: centerX + skillRadius * Math.cos(angle),
        y: centerY + skillRadius * Math.sin(angle)
      };
    });

    // 3. Opportunities in top-right / right quadrant
    const oppNodes = nodes.filter(n => n.type === 'opportunity');
    const oppRadius = 240;
    oppNodes.forEach((node, idx) => {
      const angle = (idx / Math.max(1, oppNodes.length)) * (Math.PI * 0.7) - Math.PI * 0.35;
      pos[node.id] = {
        x: centerX + oppRadius * Math.cos(angle) + 40,
        y: centerY + oppRadius * Math.sin(angle)
      };
    });

    // 4. Mentors in left quadrant
    const mentorNodes = nodes.filter(n => n.type === 'mentor');
    const mentorRadius = 240;
    mentorNodes.forEach((node, idx) => {
      const angle = Math.PI + (idx / Math.max(1, mentorNodes.length)) * (Math.PI * 0.6) - Math.PI * 0.3;
      pos[node.id] = {
        x: centerX + mentorRadius * Math.cos(angle) - 30,
        y: centerY + mentorRadius * Math.sin(angle)
      };
    });

    // 5. Teams / Startups in bottom quadrant
    const teamNodes = nodes.filter(n => n.type === 'team');
    const teamRadius = 230;
    teamNodes.forEach((node, idx) => {
      const angle = Math.PI * 0.5 + (idx / Math.max(1, teamNodes.length)) * (Math.PI * 0.5) - Math.PI * 0.25;
      pos[node.id] = {
        x: centerX + teamRadius * Math.cos(angle),
        y: centerY + teamRadius * Math.sin(angle) + 20
      };
    });

    // 6. Project nodes in top-left
    const projNodes = nodes.filter(n => n.type === 'project');
    const projRadius = 230;
    projNodes.forEach((node, idx) => {
      const angle = Math.PI * 1.25 + (idx / Math.max(1, projNodes.length)) * (Math.PI * 0.4);
      pos[node.id] = {
        x: centerX + projRadius * Math.cos(angle),
        y: centerY + projRadius * Math.sin(angle)
      };
    });

    return pos;
  }, [nodes]);

  const getNodeColor = (type) => {
    switch (type) {
      case 'user': return { fill: '#0f2445', stroke: '#2563eb', label: '#ffffff' };
      case 'skill': return { fill: '#eff6ff', stroke: '#3b82f6', label: '#1e3a8a' };
      case 'opportunity': return { fill: '#ecfdf5', stroke: '#10b981', label: '#065f46' };
      case 'mentor': return { fill: '#f5f3ff', stroke: '#8b5cf6', label: '#5b21b6' };
      case 'team': return { fill: '#fffbeb', stroke: '#f59e0b', label: '#92400e' };
      case 'project': return { fill: '#fdf2f8', stroke: '#ec4899', label: '#9d174d' };
      default: return { fill: '#f8fafc', stroke: '#94a3b8', label: '#334155' };
    }
  };

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  // Connected edges for the selected node
  const activeEdges = useMemo(() => {
    if (!selectedNodeId) return edges;
    return edges.filter(e => e.source === selectedNodeId || e.target === selectedNodeId);
  }, [selectedNodeId, edges]);

  // Filtered nodes
  const visibleNodes = useMemo(() => {
    if (filterType === 'all') return nodes;
    return nodes.filter(n => n.type === 'user' || n.type === filterType);
  }, [nodes, filterType]);

  return (
    <div style={{
      backgroundColor: 'var(--color-white)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--color-gray-200)',
      padding: '1.25rem',
      boxShadow: 'var(--shadow-sm)'
    }}>
      {/* Header & Controls */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        marginBottom: '1rem',
        paddingBottom: '0.75rem',
        borderBottom: '1px solid var(--color-gray-100)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Network size={20} color="var(--color-primary-600)" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-primary-900)' }}>
              Opportunity Graph AI Network
            </h3>
            <span style={{
              backgroundColor: '#e0f2fe',
              color: '#0369a1',
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '0.15rem 0.5rem',
              borderRadius: 'var(--radius-full)'
            }}>
              Explainable Relationships
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-500)', marginTop: '0.2rem' }}>
            Click any node to explore explainable pathways connecting skills, opportunities, mentors, and startups.
          </p>
        </div>

        {/* Filter Chips */}
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'All Connections' },
            { id: 'skill', label: 'Skills' },
            { id: 'opportunity', label: 'Opportunities' },
            { id: 'mentor', label: 'Mentors' },
            { id: 'team', label: 'Startups' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id)}
              style={{
                backgroundColor: filterType === f.id ? 'var(--color-primary-800)' : 'var(--color-gray-100)',
                color: filterType === f.id ? 'var(--color-white)' : 'var(--color-gray-700)',
                border: 'none',
                borderRadius: 'var(--radius-full)',
                padding: '0.3rem 0.75rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Canvas & Details Split View */}
      <div style={{ display: 'grid', gridTemplateColumns: selectedNode ? '1fr 280px' : '1fr', gap: '1.25rem' }}>
        {/* SVG Network Canvas */}
        <div style={{
          backgroundColor: '#0a1128',
          backgroundImage: 'radial-gradient(rgba(37, 99, 235, 0.15) 1px, transparent 0)',
          backgroundSize: '24px 24px',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          position: 'relative'
        }}>
          <svg
            viewBox="0 0 800 600"
            style={{ width: '100%', height: 'auto', minHeight: '440px', display: 'block' }}
          >
            <defs>
              <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.6" />
              </linearGradient>
            </defs>

            {/* Render Edges */}
            {activeEdges.map(edge => {
              const srcPos = nodePositions[edge.source];
              const tgtPos = nodePositions[edge.target];
              if (!srcPos || !tgtPos) return null;

              const isHighlighted = selectedNodeId && (edge.source === selectedNodeId || edge.target === selectedNodeId);

              return (
                <g key={edge.id}>
                  <line
                    x1={srcPos.x}
                    y1={srcPos.y}
                    x2={tgtPos.x}
                    y2={tgtPos.y}
                    stroke={isHighlighted ? '#60a5fa' : 'rgba(148, 163, 184, 0.25)'}
                    strokeWidth={isHighlighted ? 2.5 : 1.2}
                    strokeDasharray={edge.relationship.includes('seeking') ? '4 3' : 'none'}
                  />
                </g>
              );
            })}

            {/* Render Nodes */}
            {visibleNodes.map(node => {
              const pos = nodePositions[node.id];
              if (!pos) return null;

              const colors = getNodeColor(node.type);
              const isSelected = selectedNodeId === node.id;
              const isUser = node.type === 'user';
              const radius = isUser ? 28 : (node.type === 'skill' ? 18 : 22);

              return (
                <g
                  key={node.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() => {
                    setSelectedNodeId(node.id);
                    if (onNodeClick) onNodeClick(node);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Glow circle if selected */}
                  {isSelected && (
                    <circle
                      r={radius + 8}
                      fill="none"
                      stroke="#60a5fa"
                      strokeWidth="2.5"
                      strokeDasharray="4 2"
                      opacity="0.8"
                    />
                  )}

                  {/* Main Circle */}
                  <circle
                    r={radius}
                    fill={isUser ? '#1e40af' : colors.fill}
                    stroke={isUser ? '#93c5fd' : colors.stroke}
                    strokeWidth={isSelected ? 3 : 2}
                    filter="drop-shadow(0px 3px 6px rgba(0,0,0,0.3))"
                  />

                  {/* Node Label */}
                  <text
                    textAnchor="middle"
                    dy={radius + 15}
                    fill="#e2e8f0"
                    fontSize={isUser ? "12" : "10"}
                    fontWeight={isUser || isSelected ? "700" : "500"}
                  >
                    {node.label.length > 18 ? node.label.substring(0, 16) + '...' : node.label}
                  </text>

                  {/* Icon or Type initial inside circle */}
                  <text
                    textAnchor="middle"
                    dy="4"
                    fill={isUser ? "#ffffff" : colors.label}
                    fontSize={isUser ? "13" : "9"}
                    fontWeight="800"
                  >
                    {isUser ? 'ME' : node.type.substring(0, 3).toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Canvas Legend */}
          <div style={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(4px)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.4rem 0.75rem',
            display: 'flex',
            gap: '0.85rem',
            fontSize: '0.7rem',
            color: '#cbd5e1'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#3b82f6' }}></span> Skill
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10b981' }}></span> Opportunity
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#8b5cf6' }}></span> Mentor
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#f59e0b' }}></span> Startup
            </span>
          </div>
        </div>

        {/* Selected Node Details Drawer */}
        {selectedNode && (
          <div style={{
            backgroundColor: 'var(--color-gray-50)',
            border: '1px solid var(--color-gray-200)',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{
                display: 'inline-block',
                textTransform: 'uppercase',
                fontSize: '0.65rem',
                fontWeight: 800,
                color: 'var(--color-primary-600)',
                letterSpacing: '0.05em',
                marginBottom: '0.25rem'
              }}>
                {selectedNode.type} Node
              </div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-primary-900)', marginBottom: '0.35rem' }}>
                {selectedNode.label}
              </h4>
              {selectedNode.subtext && (
                <div style={{ fontSize: '0.85rem', color: 'var(--color-gray-600)', marginBottom: '1rem', lineHeight: 1.4 }}>
                  {selectedNode.subtext}
                </div>
              )}

              <div style={{ borderTop: '1px solid var(--color-gray-200)', paddingTop: '0.75rem', marginTop: '0.75rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-gray-500)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  Explainable Pathways:
                </div>
                {activeEdges.slice(0, 4).map(e => (
                  <div key={e.id} style={{
                    fontSize: '0.8rem',
                    color: 'var(--color-gray-700)',
                    padding: '0.3rem 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}>
                    <ArrowRight size={13} color="var(--color-primary-600)" />
                    <span>{e.relationship.replace(/_/g, ' ')}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedNodeId(null)}
              className="btn btn-outline"
              style={{ width: '100%', marginTop: '1rem', fontSize: '0.8rem', padding: '0.4rem' }}
            >
              Clear Selection
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
