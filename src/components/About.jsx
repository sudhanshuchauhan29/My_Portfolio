import React from 'react';
import Section from './Section';

const About = () => {
  return (
    <Section id="about" title="About Me">
      <div className="about-grid">
        <div className="about-info">
          <p>
            Hi, I’m Sudhanshu, a B.Tech student currently in my 6th semester, passionate about building modern web applications and solving real-world problems through code. I specialize in web development and enjoy creating user-friendly, scalable, and efficient solutions. With a strong foundation in programming and problem-solving, I am continuously exploring new technologies to enhance my skills and deliver impactful projects.
          </p>
          <div className="info-list">
            <div className="info-item">
              <i className="fa-solid fa-graduation-cap"></i>
              <div>
                <h4>Education</h4>
                <p>B.Tech (6th Semester)</p>
              </div>
            </div>
            <div className="info-item">
              <i className="fa-solid fa-code"></i>
              <div>
                <h4>Interests</h4>
                <p>
                  Web Development, DSA, Problem Solving, Agentic AI, Java Developer
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="about-img">
          <div className="img-frame">
            <img src="assets/myPic.png" alt="Sudhanshu Chauhan" />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
