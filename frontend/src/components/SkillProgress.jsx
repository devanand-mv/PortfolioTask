import React, { useState, useEffect } from 'react';

export default function SkillProgress({ name, level }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Small timeout to trigger CSS transition animation on mount
    const timer = setTimeout(() => {
      setWidth(level);
    }, 150);

    return () => clearTimeout(timer);
  }, [level]);

  return (
    <div className="skill-item">
      <div className="skill-info">
        <span className="skill-name">{name}</span>
        <span className="skill-percentage">{level}%</span>
      </div>
      <div className="skill-bar-container">
        <div 
          className="skill-bar-fill" 
          style={{ width: `${width}%` }}
        ></div>
      </div>
    </div>
  );
}
