import React from 'react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const tagsList = project.tags ? project.tags.split(',').map(tag => tag.trim()) : [];

  return (
    <div className={`modal-overlay ${project ? 'active' : ''}`} onClick={onClose}>
      <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal-btn" onClick={onClose}>×</button>
        
        <div className="modal-image-placeholder">
          {project.title.substring(0, 2).toUpperCase()}
        </div>
        
        <span className="modal-category">{project.category}</span>
        <h2 className="modal-title">{project.title}</h2>
        
        <div className="project-tags" style={{ margin: '16px 0 24px 0' }}>
          {tagsList.map((tag, idx) => (
            <span key={idx} className="project-tag" style={{ fontSize: '0.9rem', padding: '6px 12px' }}>
              {tag}
            </span>
          ))}
        </div>
        
        <div className="modal-body">
          <p>{project.longDescription}</p>
        </div>
        
        <div className="project-links" style={{ justifyContent: 'flex-start', gap: '20px' }}>
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
            >
              Visit Live Site ↗
            </a>
          )}
          {project.githubUrl && (
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
            >
              View Code Repository ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
