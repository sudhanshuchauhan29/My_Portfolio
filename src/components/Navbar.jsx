import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(prev => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const navbarStyle = scrolled
    ? { backgroundColor: 'rgba(15, 23, 42, 0.95)', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)' }
    : { backgroundColor: 'rgba(15, 23, 42, 0.8)', boxShadow: 'none' };

  return (
    <nav className="navbar" style={navbarStyle}>
      <div className="container">
        <a href="#home" className="logo" onClick={closeMobileMenu}>
          <img src="assets/logo.png" alt="Logo" />
        </a>
        <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          <li>
            <a href="#home" onClick={closeMobileMenu}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={closeMobileMenu}>
              About
            </a>
          </li>
          <li>
            <a href="#skills" onClick={closeMobileMenu}>
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" onClick={closeMobileMenu}>
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" onClick={closeMobileMenu}>
              Contact
            </a>
          </li>
        </ul>
        <div className="menu-btn" onClick={toggleMobileMenu}>
          <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
