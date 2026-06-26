import React from 'react';

export default function ExperienceTimeline({ experiences }) {
  if (!experiences || experiences.length === 0) {
    return <p style={{ color: 'var(--text-secondary)' }}>No experience items listed.</p>;
  }

  return (
    <div className="timeline">
      {experiences.map((exp) => {
        // Split bullet points by newline if stored that way
        const descriptionLines = exp.description 
          ? exp.description.split('\n').filter(line => line.trim()) 
          : [];

        return (
          <div key={exp.id} className="timeline-item">
            <div className="timeline-dot"></div>
            
            <div className="timeline-header">
              <div>
                <h4 className="timeline-role">{exp.role}</h4>
                <span className="timeline-company">{exp.company}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginLeft: '12px' }}>
                  {exp.location}
                </span>
              </div>
              <span className="timeline-duration">{exp.duration}</span>
            </div>
            
            <ul className="timeline-desc">
              {descriptionLines.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
