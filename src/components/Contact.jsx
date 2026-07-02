import React, { useState } from 'react';
import Section from './Section';
import Button from './Button';

const Contact = () => {
  const [status, setStatus] = useState({
    submitted: false,
    submitting: false,
    error: false,
    message: ""
  });

  const handleOnSubmit = (e) => {
    e.preventDefault();
    setStatus({ submitted: false, submitting: true, error: false, message: "" });
    
    const form = e.target;
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: {
        'Accept': 'application/json'
      }
    })
      .then((response) => {
        if (response.ok) {
          setStatus({
            submitted: true,
            submitting: false,
            error: false,
            message: "✅ Message sent successfully! I'll get back to you soon."
          });
          form.reset();
        } else {
          response.json().then((data) => {
            const errorMsg = data?.errors?.map((err) => err.message).join(', ') || 'Submission failed.';
            setStatus({
              submitted: false,
              submitting: false,
              error: true,
              message: `❌ ${errorMsg}`
            });
          });
        }
      })
      .catch(() => {
        setStatus({
          submitted: false,
          submitting: false,
          error: true,
          message: "❌ Oops! There was a network problem submitting your form. Please try again."
        });
      });
  };

  return (
    <Section id="contact" title="Get In Touch">
      <div className="contact-grid">
        <div className="contact-info">
          <h3>Contact Details</h3>
          <div className="contact-item">
            <i className="fa-solid fa-envelope"></i>
            <p>chauhansudhanshu234@gmail.com</p>
          </div>
          <div className="contact-item">
            <i className="fa-solid fa-location-dot"></i>
            <p>India</p>
          </div>
          <div className="social-links">
            <a href="https://github.com/sudhanshuchauhan29" target="_blank" rel="noopener noreferrer" title="GitHub">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/sudhanshu-chauhan-b82371312/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href="tel:+917300978233" title="Phone">
              <i className="fa-solid fa-phone"></i>
            </a>
          </div>
        </div>
        
        <div className="contact-form-container">
          <form 
            className="contact-form" 
            id="contactForm"  
            action="https://formspree.io/f/xnjoppjk" 
            method="post"
            onSubmit={handleOnSubmit}
          >
            <input type="hidden" name="_subject" value="New Portfolio Message!" />
            
            <div className="form-group">
              <input type="text" placeholder="Your Name" required name="name" />
            </div>
            <div className="form-group">
              <input
                type="email"
                placeholder="Your Email"
                required
                name="email"
              />
            </div>
            <div className="form-group">
              <textarea
                rows="5"
                placeholder="Your Message"
                required
                name="message"
              ></textarea>
            </div>
            
            <Button type="submit" variant="primary" disabled={status.submitting}>
              {status.submitting ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
          
          {status.message && (
            <p 
              className="form-status-msg" 
              style={{ 
                marginTop: '1.5rem', 
                fontSize: '1rem', 
                fontWeight: '600',
                color: status.error ? '#f87171' : '#4ade80',
                transition: 'all 0.3s ease'
              }}
            >
              {status.message}
            </p>
          )}
        </div>
      </div>
    </Section>
  );
};

export default Contact;
