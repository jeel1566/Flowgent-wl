import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        
        {/* Left Side: Logo and Credits */}
        <div className="footer-left">
          <div className="footer-logo">Flowgent</div>
          <p className="footer-credits">
            Made with care by <strong>Jeel Patel</strong>. &copy; 2026 Flowgent&trade;
          </p>
        </div>

        {/* Right Side: Links */}
        <div className="footer-right">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#sayhello">Say Hello</a>
          <a href="#twitter">Twitter</a>
          <a href="#linkedin">LinkedIn</a>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
