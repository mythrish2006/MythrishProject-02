import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  Sparkles,
  Tag,
  Check,
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate('/products');
  };

  return (
    <div className="home-page">
      {/* 1. Hero Section with Premium Green & White Theme */}
      <section className="hero-section">
        <div className="hero-pattern" />
        <div className="hero-container">
          {/* Left Content */}
          <div className="hero-content">
            <div className="hero-tag">
              <Sparkles size={16} />
              <span>Premium Online Shopping Destination</span>
            </div>

            <h1 className="hero-title">
              Welcome to <span>MV SuperStore</span>
            </h1>

            <p className="hero-subtitle">
              Discover an exceptional curated collection of premium menswear, luxury watches,
              authentic sportswear, handcrafted spiritual sculptures, fine jewellery, and modern home decor.
              Experience guaranteed quality with transparent price calculations and fast delivery across India.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={handleShopNow}
                title="Browse our complete product catalog"
              >
                <span>SHOP NOW</span>
                <ArrowRight size={20} />
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate('/about')}
              >
                <span>Learn About Us</span>
              </button>
            </div>
          </div>

          {/* Right Visual / Logo Card */}
          <div className="hero-visual">
            <div className="hero-logo-card">
              <img
                src="/images/logo.jpg"
                alt="MV SuperStore Official Logo"
                className="hero-logo-img"
              />
              <div className="hero-card-badge">
                <div className="badge-item">
                  <div className="badge-number">12+</div>
                  <div className="badge-label">Categories</div>
                </div>
                <div className="badge-item">
                  <div className="badge-number">100%</div>
                  <div className="badge-label">Genuine</div>
                </div>
                <div className="badge-item">
                  <div className="badge-number">24/7</div>
                  <div className="badge-label">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Badges Bar */}
      <section className="trust-bar">
        <div className="trust-container">
          <div className="trust-item">
            <div className="trust-icon-box">
              <Truck size={24} />
            </div>
            <div className="trust-text">
              <h4>Fast &amp; Insured Shipping</h4>
              <p>Prompt door-to-door delivery across India</p>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon-box">
              <ShieldCheck size={24} />
            </div>
            <div className="trust-text">
              <h4>100% Quality Guaranteed</h4>
              <p>Hand-inspected, premium verified items</p>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon-box">
              <RotateCcw size={24} />
            </div>
            <div className="trust-text">
              <h4>7-Day Easy Returns</h4>
              <p>Hassle-free exchanges and money back</p>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon-box">
              <Headphones size={24} />
            </div>
            <div className="trust-text">
              <h4>Dedicated Customer Care</h4>
              <p>Support via call &amp; email: 9020364590</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Promotional Highlights / Featured Categories */}
      <section className="home-section">
        <div className="section-header">
          <span className="section-tag">Explore Collections</span>
          <h2 className="section-title">Designed for Modern Lifestyles</h2>
          <p className="section-subtitle">
            From sharp corporate formals and weekend casuals to top-tier sports equipment and sacred
            decor, MV SuperStore combines value, elegance, and durability.
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="about-cards-grid">
          <div className="about-feature-card">
            <div className="about-feature-icon">👔</div>
            <h3>Apparel &amp; Fashion</h3>
            <p>
              Premium organic cotton polo t-shirts, executive slim-fit formal shirts, and tailored poly-viscose trousers tailored to perfection.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">🏏</div>
            <h3>Sports &amp; Fitness</h3>
            <p>
              Tournament-ready English willow cricket bats, thermal-bonded match footballs, and high-traction athletic running shoes.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="about-feature-icon">🕊️</div>
            <h3>Decor &amp; Luxury</h3>
            <p>
              Serene meditating Buddha idols, silent sweep wall clocks, genuine leather wallets, and sparkling emerald pendants.
            </p>
          </div>
        </div>

        {/* Big Promotional Banner */}
        <div className="promo-banner">
          <div className="promo-content">
            <span className="promo-tag">
              <Tag size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
              Special Seasonal Privilege
            </span>
            <h2 className="promo-title">Up to 30% Off on Top Selected Categories!</h2>
            <p className="promo-desc">
              Automatic transparent price calculations showing your original price, instant discount savings,
              and standardized GST breakdowns on every item.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={handleShopNow}
            >
              <span>Explore The Store</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
