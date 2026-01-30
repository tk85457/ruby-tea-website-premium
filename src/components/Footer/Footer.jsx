import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <h2 className="footer-logo">RUBY TEA</h2>
          <p className="footer-tagline">Redefining the heritage of Indian tea.</p>
        </div>

        <div className="site-footer__copyright">
          <span className="caption">© {new Date().getFullYear()} Ruby Tea Limited.</span>
          <p className="footer-legal">A commitment to purity and excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
