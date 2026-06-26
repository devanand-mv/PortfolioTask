import React from 'react';

export default function ProjectCard({ project, onOpenModal }) {
  // Split tags string by comma to render tags
  const tagsList = project.tags ? project.tags.split(',').map(tag => tag.trim()) : [];

  return (
    <div className="glass-card project-card">
      <div className="project-image-wrapper">
        {project.image && project.image !== '/projects/placeholder.jpg' ? (
          // In local environment or without actual image files, we fall back to design gradient
          <div className="project-image-placeholder">
            {project.title.substring(0, 2).toUpperCase()}
          </div>
        ) : (
          <div className="project-image-placeholder">
            {project.title.substring(0, 2).toUpperCase()}
          </div>
        )}
      </div>
      
      <div className="project-card-content">
        <span className="project-card-category">{project.category}</span>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-desc">{project.description}</p>
        
        <div className="project-tags">
          {tagsList.map((tag, idx) => (
            <span key={idx} className="project-tag">{tag}</span>
          ))}
        </div>
        
        <div className="project-links">
          <button 
            className="btn btn-secondary" 
            style={{ padding: '6px 14px', fontSize: '0.85rem', flexGrow: 1 }}
            onClick={() => onOpenModal(project)}
          >
            Details
          </button>
          {project.githubUrl && (
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-link"
              style={{ fontSize: '0.85rem' }}
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
