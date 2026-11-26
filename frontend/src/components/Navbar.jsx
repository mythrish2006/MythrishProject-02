import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

const Navbar = ({ cartCount, onOpenCart }) => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand Logo & Name */}
        <Link to="/" className="nav-brand">
          <img
            src="/images/logo.jpg"
            alt="MV SuperStore Logo"
            className="brand-logo-img"
            onError={(e) => {
              // Graceful fallback if image path is altered
              e.target.style.display = 'none';
            }}
          />
          <div className="brand-text-block">
            <span className="brand-title">
              MV <span>SuperStore</span>
            </span>
            <span className="brand-subtitle">Premium Online Shopping</span>
          </div>
        </Link>

        {/* Navigation Links on Top-Right Corner */}
        <nav>
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                HOME
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                ABOUT
              </NavLink>
            </li>
            <li>
              <button
                type="button"
                className="nav-cart-btn"
                onClick={onOpenCart}
                aria-label="View Shopping Cart"
              >
                <ShoppingCart size={18} />
                <span>SHOP</span>
                <span className="cart-badge">{cartCount}</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
