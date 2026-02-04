import React from 'react';

const centerX = 150;
const centerY = 150;
const radius = 100;

export default function RadarChart({ skills, idealSkills }) {
  const skillLabels = Object.keys(skills || {});
  const angleStep = (2 * Math.PI) / (skillLabels.length || 1);

  const getPoint = (value, index, r = radius) => {
    const angle = index * angleStep - Math.PI / 2;
    const normalizedValue = (value || 0) / 100;
    return {
      x: centerX + Math.cos(angle) * r * normalizedValue,
      y: centerY + Math.sin(angle) * r * normalizedValue,
    };
  };

  const createPath = (values) => {
    const vals = values || {};
    const points = Object.values(vals).map((v, i) => getPoint(v, i));
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
  };

  const gridLevels = [20, 40, 60, 80, 100];

  return (
    <svg viewBox="0 0 300 300" className="w-full max-w-sm mx-auto">
      <defs>
        <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="idealGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {gridLevels.map((level) => (
        <polygon
          key={level}
          points={skillLabels.map((_, idx) => {
            const p = getPoint(level, idx);
            return `${p.x},${p.y}`;
          }).join(' ')}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="1"
        />
      ))}
      {skillLabels.map((_, i) => {
        const endPoint = getPoint(100, i);
        return (
          <line
            key={i}
            x1={centerX}
            y1={centerY}
            x2={endPoint.x}
            y2={endPoint.y}
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        );
      })}
      {idealSkills && Object.keys(idealSkills).length > 0 && (
        <path
          d={createPath(idealSkills)}
          fill="url(#idealGradient)"
          stroke="#10b981"
          strokeWidth="2"
          strokeDasharray="5,5"
        />
      )}
      <path
        d={createPath(skills)}
        fill="url(#skillGradient)"
        stroke="#1d4ed8"
        strokeWidth="2"
      />
      {skillLabels.map((label, i) => {
        const point = getPoint(115, i);
        return (
          <text
            key={label}
            x={point.x}
            y={point.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-xs font-medium fill-slate-600"
            style={{ fontSize: '9px' }}
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}
