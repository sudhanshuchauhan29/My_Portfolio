import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    // 1. Scroll listener for Back to Top Button visibility
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // 2. Intersection Observer for Scroll Reveal Animations
    const observerOptions = {
      threshold: 0.05
    };

    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          scrollObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Target elements to animate on scroll
    const animateElements = document.querySelectorAll(
      '.section-heading, .about-grid, .skill-card, .project-card, .contact-grid'
    );

    animateElements.forEach(element => {
      scrollObserver.observe(element);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      animateElements.forEach(element => {
        scrollObserver.unobserve(element);
      });
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />

      {/* Back to Top Button */}
      <div 
        className={`back-to-top ${showBackToTop ? 'show' : ''}`} 
        onClick={scrollToTop}
        title="Back to Top"
      >
        <i className="fa-solid fa-arrow-up"></i>
      </div>
    </>
  );
}

export default App;
