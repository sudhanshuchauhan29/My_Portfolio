import React from 'react';

const SkillCard = ({ name, iconClass, color }) => {
  return (
    <div className="skill-card">
      <i className={iconClass} style={color ? { color } : {}}></i>
      <h4>{name}</h4>
    </div>
  );
};

export default SkillCard;
