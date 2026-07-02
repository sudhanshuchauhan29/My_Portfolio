import React from 'react';

const ProjectCard = ({ title, description, image, techStack = [], github, demo }) => {
  return (
    <div className="project-card">
      <div className="project-img">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="project-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tech-stack">
          {techStack.map((tech, index) => (
            <span key={index}>{tech}</span>
          ))}
        </div>
        <div className="project-links">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" title="View Source on GitHub">
              <i className="fa-brands fa-github"></i>
            </a>
          )}
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer" title="View Live Demo">
              <i className="fa-solid fa-external-link"></i>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
