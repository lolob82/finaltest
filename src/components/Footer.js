import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope, FaLeaf } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3><FaLeaf className="footer-logo-icon" /> NatureMama Heritage</h3>
          <p>The power of nature for your well-being</p>
          <p className="footer-tagline">Ancestral wisdom meets modern science</p>
        </div>
        <div className="footer-section">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/history">Our History</Link></li>
            <li><Link to="/products">Our Products</Link></li>
            <li><Link to="/commitments">Our Commitments</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Product Lines</h4>
          <ul>
            <li>Vitality Line</li>
            <li>Serenity Line</li>
            <li>Immunity Line</li>
            <li>Children's Line</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#" aria-label="Facebook"><FaFacebook /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="mailto:hello@naturemama.com" aria-label="Email"><FaEnvelope /></a>
          </div>
          <p className="footer-certifications">
            🌿 European Organic Certified<br />
            🏆 Mission-Driven Company
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 NatureMama Heritage. All rights reserved.</p>
        <p className="footer-commitment">1% of revenue donated to biodiversity preservation</p>
      </div>
    </footer>
  );
};

export default Footer;
