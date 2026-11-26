import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Info */}
        <div className="footer-brand">
          <h3>
            MV <span>SuperStore</span>
          </h3>
          <p>
            Your premier multi-category shopping destination in India. Offering high-quality clothing,
            lifestyle accessories, sports gear, home decor, and spiritual artifacts at unmatched value.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: '#a7f3d0', fontSize: '0.85rem' }}>
            <ShieldCheck size={18} />
            <span>100% Verified Quality & Safe Payments</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Home Page</Link></li>
            <li><Link to="/products">Shop All Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/about#contact">Contact Support</Link></li>
          </ul>
        </div>

        {/* Product Categories */}
        <div className="footer-column">
          <h4>Categories</h4>
          <ul className="footer-links">
            <li><Link to="/products">Men's Apparel</Link></li>
            <li><Link to="/products">Sports & Cricket</Link></li>
            <li><Link to="/products">Watches & Clocks</Link></li>
            <li><Link to="/products">Home & Statues</Link></li>
            <li><Link to="/products">Jewellery & Accessories</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-column">
          <h4>Direct Contact</h4>
          <div className="footer-contact-item">
            <Mail size={16} color="#10b981" />
            <a href="mailto:mvsuperstores@gmail.com">mvsuperstores@gmail.com</a>
          </div>
          <div className="footer-contact-item">
            <Phone size={16} color="#10b981" />
            <a href="tel:9020364590">+91 9020364590</a>
          </div>
          <div className="footer-contact-item">
            <MapPin size={16} color="#10b981" />
            <span>Chennai, Tamil Nadu, India</span>
          </div>
        </div>
      </div>

      {/* Mandatory Footer Content from Specifications */}
      <div className="footer-bottom">
        <p className="footer-thankyou-msg">
          THANK YOU FOR VISITING MV SUPERSTORE!
        </p>
        <p className="footer-copy">
          ALL RIGHTS RESERVED. &copy; 2026 MV SuperStore.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
