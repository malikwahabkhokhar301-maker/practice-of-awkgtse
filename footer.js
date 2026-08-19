import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>AWKGTS&E</h3>
          <p>Ahmad Wahab Khokhar Group of Tech & Software Engineering</p>
          <p>Empowering the next generation of tech leaders</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/login">Login</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@awkgtse.com</p>
          <p>Phone: +1 234 567 890</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 AWKGTS&E. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;