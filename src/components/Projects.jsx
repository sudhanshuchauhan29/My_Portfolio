import React from 'react';
import Section from './Section';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

const Projects = () => {
  return (
    <Section id="projects" title="Recent Projects">
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            image={project.image}
            techStack={project.techStack}
            github={project.github}
            demo={project.demo}
          />
        ))}
      </div>
    </Section>
  );
};

export default Projects;
