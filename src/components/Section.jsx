import React from 'react';

const Section = ({ id, className = '', title, children }) => {
  return (
    <section id={id} className={`${id} ${className}`}>
      <div className="container">
        {title && <h2 className="section-heading">{title}</h2>}
        {children}
      </div>
    </section>
  );
};

export default Section;
