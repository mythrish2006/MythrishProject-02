import React from 'react';
import { ShoppingCart, Zap, Star } from 'lucide-react';

/**
 * Calculates discount, GST, and final price accurately
 */
export const calculatePriceDetails = (originalPrice, discountPercent, gstPercent) => {
  const orig = Number(originalPrice) || 0;
  const discPct = Number(discountPercent) || 0;
  const gstPct = Number(gstPercent) || 0;

  const discountAmount = Math.round(orig * (discPct / 100));
  const discountedPrice = orig - discountAmount;
  const gstAmount = Math.round(discountedPrice * (gstPct / 100));
  const finalPrice = discountedPrice + gstAmount;

  return {
    originalPrice: orig,
    discountPercent: discPct,
    discountAmount,
    discountedPrice,
    gstPercent: gstPct,
    gstAmount,
    finalPrice,
  };
};

const ProductCard = ({ product, onAddToCart, onBuyNow }) => {
  const {
    id,
    name,
    category,
    description,
    image,
    originalPrice,
    discount,
    gst,
    rating = 4.8,
  } = product;

  // Real-time JavaScript pricing calculations
  const price = calculatePriceDetails(originalPrice, discount, gst);

  return (
    <div className="product-card">
      {/* Product Image & Badges */}
      <div className="card-img-container">
        <img
          src={image}
          alt={name}
          className="card-img"
          loading="lazy"
          onError={(e) => {
            // Elegant fallback SVG placeholder if remote image fails
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80';
          }}
        />
        <span className="discount-badge">Save {discount}%</span>
        <span className="category-tag-badge">{category}</span>
      </div>

      {/* Card Content */}
      <div className="card-body">
        {/* Rating preview */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.4rem', color: '#f59e0b', fontSize: '0.82rem', fontWeight: 700 }}>
          <Star size={14} fill="#f59e0b" color="#f59e0b" />
          <span>{rating}</span>
          <span style={{ color: '#94a3b8', fontWeight: 500 }}>(Verified)</span>
        </div>

        <h3 className="card-title">{name}</h3>
        <p className="card-description" title={description}>{description}</p>

        {/* Detailed Price Calculation Breakdown as per academic requirements */}
        <div className="price-breakdown-card">
          <div className="breakdown-row strike">
            <span>Original Price:</span>
            <span>₹{price.originalPrice.toLocaleString('en-IN')}</span>
          </div>

          <div className="breakdown-row">
            <span>Discount ({price.discountPercent}%):</span>
            <span className="highlight-discount">- ₹{price.discountAmount.toLocaleString('en-IN')}</span>
          </div>

          <div className="breakdown-row">
            <span>Price after Discount:</span>
            <span>₹{price.discountedPrice.toLocaleString('en-IN')}</span>
          </div>

          <div className="breakdown-row">
            <span>GST ({price.gstPercent}%):</span>
            <span className="highlight-gst">+ ₹{price.gstAmount.toLocaleString('en-IN')}</span>
          </div>

          <div className="breakdown-final-row">
            <span className="final-price-label">Final Price:</span>
            <span className="final-price-value">₹{price.finalPrice.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Card Action Buttons: Add to Cart & Buy Now */}
        <div className="card-actions">
          <button
            type="button"
            className="btn-add-cart"
            onClick={() => onAddToCart(product)}
            title="Add this item to your cart"
          >
            <ShoppingCart size={16} />
            <span>Add to Cart</span>
          </button>

          <button
            type="button"
            className="btn-buy-now"
            onClick={() => onBuyNow(product)}
            title="Instant Checkout with Buy Now"
          >
            <Zap size={16} fill="white" />
            <span>Buy Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
