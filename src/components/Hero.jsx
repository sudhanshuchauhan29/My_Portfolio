import React from 'react';
import Button from './Button';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h3 className="intro-text">Hello, my name is</h3>
          <h1 className="main-name">Sudhanshu Chauhan</h1>
          <h2 className="main-title">Aspiring Full Stack Developer</h2>
          <p className="intro-para">
            I'm a B.Tech student (6th Semester) passionate about building clean,
            functional, and user-friendly web applications.
          </p>
          <div className="hero-btns">
            <Button href="#projects" variant="primary">
              View Projects
            </Button>
            <Button href="assets/resume.pdf" variant="secondary" target="_blank" download>
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
