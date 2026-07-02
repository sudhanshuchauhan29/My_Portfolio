import React from 'react';
import Section from './Section';
import SkillCard from './SkillCard';
import { skills } from '../data/skills';

const Skills = () => {
  return (
    <Section id="skills" title="My Skills">
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <SkillCard
            key={index}
            name={skill.name}
            iconClass={skill.iconClass}
            color={skill.color}
          />
        ))}
      </div>
    </Section>
  );
};

export default Skills;
