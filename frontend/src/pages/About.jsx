import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  Award,
  Users,
  Send,
  CheckCircle,
  ShoppingBag,
} from 'lucide-react';

const About = () => {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleInputChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setFeedbackSubmitted(true);
      setTimeout(() => {
        setFeedbackSubmitted(false);
        setContactForm({ name: '', email: '', subject: '', message: '' });
      }, 4000);
    }
  };

  return (
    <div className="about-page">
      {/* 1. About Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="section-tag" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', borderColor: 'transparent' }}>
            Our Heritage &amp; Vision
          </span>
          <h1>About MV SuperStore</h1>
          <p>
            MV SuperStore is a premier online shopping destination offering high-quality clothing,
            lifestyle accessories, sports equipment, decorative artifacts, and essentials at affordable prices.
            We are dedicated to bringing unmatched excellence, honest transparency, and memorable customer delight to every doorstep.
          </p>
        </div>
      </section>

      {/* 2. Core Pillars & Commitments */}
      <section className="home-section" style={{ marginTop: '3.5rem' }}>
        <div className="section-header">
          <span className="section-tag">Why Choose Us</span>
          <h2 className="section-title">Our Commitment to Excellence</h2>
          <p className="section-subtitle">
            Every product catalogued in MV SuperStore passes thorough material inspection and verification standards.
          </p>
        </div>

        <div className="about-cards-grid">
          <div className="about-feature-card">
            <div className="about-feature-icon">
              <ShieldCheck size={28} />
            </div>
            <h3>Uncompromising Quality</h3>
            <p>
              From certified Grade-1 English willow bats and organic cotton wear to precision quartz timepieces,
              we source solely from authorized artisans and manufacturers.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">
              <Award size={28} />
            </div>
            <h3>Transparent Price &amp; GST</h3>
            <p>
              No hidden surcharges. Our real-time price calculator transparently breaks down your retail MRP,
              instant promotional savings, and applicable GST on every single checkout.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">
              <Users size={28} />
            </div>
            <h3>Customer-Centric Care</h3>
            <p>
              Customer satisfaction is our highest metric. Enjoy fast dispatch, easy return assistance,
              and dedicated phone/email support based right here in Chennai.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Contact Information Section */}
      <section className="contact-section" id="contact">
        <div className="contact-card-box">
          {/* Left Panel: Official Store Contact Details */}
          <div className="contact-info-panel">
            <div>
              <h3>Get In Touch</h3>
              <p>
                Have a question about our products, bulk orders, or your existing order status?
                Our Chennai-based customer relations team is delighted to assist you.
              </p>

              <div className="contact-detail-items">
                {/* Email */}
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Mail size={20} />
                  </div>
                  <div className="contact-item-text">
                    <h5>Store Email</h5>
                    <a href="mailto:mvsuperstores@gmail.com">mvsuperstores@gmail.com</a>
                  </div>
                </div>

                {/* Phone */}
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Phone size={20} />
                  </div>
                  <div className="contact-item-text">
                    <h5>Phone Number</h5>
                    <a href="tel:9020364590">+91 9020364590</a>
                  </div>
                </div>

                {/* Location */}
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <MapPin size={20} />
                  </div>
                  <div className="contact-item-text">
                    <h5>Headquarters &amp; Hub</h5>
                    <p>Chennai, Tamil Nadu, India</p>
                  </div>
                </div>

                {/* Support Hours */}
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <Clock size={20} />
                  </div>
                  <div className="contact-item-text">
                    <h5>Customer Hours</h5>
                    <p>Mon - Sat: 9:00 AM - 8:00 PM IST</p>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
              <p style={{ fontSize: '0.85rem', color: '#a7f3d0', margin: 0 }}>
                &bull; Prompt response guaranteed within 24 business hours.
              </p>
            </div>
          </div>

          {/* Right Panel: Send a Message Form */}
          <div className="contact-form-panel">
            <h3>Send Us a Message</h3>
            <p>Fill out the form below and our team will get back to you promptly.</p>

            {feedbackSubmitted ? (
              <div style={{ padding: '2rem 1rem', textAlign: 'center', background: '#f0fdf4', borderRadius: '12px', border: '1px solid #86efac' }}>
                <CheckCircle size={48} color="#16a34a" style={{ margin: '0 auto 0.75rem' }} />
                <h4 style={{ color: '#064e3b', marginBottom: '0.5rem' }}>Thank You for Reaching Out!</h4>
                <p style={{ color: '#475569', fontSize: '0.9rem' }}>
                  Your query has been forwarded to <strong>mvsuperstores@gmail.com</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="form-input"
                    placeholder="Enter your full name"
                    value={contactForm.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="form-input"
                    placeholder="your.email@example.com"
                    value={contactForm.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    className="form-input"
                    placeholder="Product inquiry, order status, or feedback"
                    value={contactForm.subject}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Your Message</label>
                  <textarea
                    rows={4}
                    name="message"
                    required
                    className="form-input"
                    style={{ resize: 'vertical' }}
                    placeholder="How can we assist you today?"
                    value={contactForm.message}
                    onChange={handleInputChange}
                  />
                </div>

                <button type="submit" className="btn-place-order">
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. Thank You Visiting Banner */}
      <div className="thank-you-banner">
        <h2>THANK YOU FOR VISITING MV SUPERSTORE!</h2>
        <p>
          We truly value your patronage and look forward to serving all your lifestyle,
          clothing, sports, and home shopping needs with unmatched distinction.
        </p>
      </div>
    </div>
  );
};

export default About;
