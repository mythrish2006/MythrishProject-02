import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { calculatePriceDetails } from './ProductCard';

const Cart = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutAll,
}) => {
  if (!isOpen) return null;

  // Calculate cart grand total with exact breakdown
  const cartSummary = cartItems.reduce(
    (acc, item) => {
      const price = calculatePriceDetails(item.originalPrice, item.discount, item.gst);
      const itemFinalTotal = price.finalPrice * item.quantity;
      acc.totalFinalPrice += itemFinalTotal;
      acc.totalItems += item.quantity;
      return acc;
    },
    { totalFinalPrice: 0, totalItems: 0 }
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <h3>
            <ShoppingBag size={22} />
            <span>Your Shopping Cart ({cartSummary.totalItems} items)</span>
          </h3>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close Cart">
            <X size={22} />
          </button>
        </div>

        {/* Modal Body / Items List */}
        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag className="cart-empty-icon" />
              <h3>Your cart is empty</h3>
              <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                Looks like you haven't added anything to your cart yet. Explore our 12 categories!
              </p>
            </div>
          ) : (
            cartItems.map((item) => {
              const price = calculatePriceDetails(item.originalPrice, item.discount, item.gst);
              const itemTotal = price.finalPrice * item.quantity;

              return (
                <div key={item.id} className="cart-item">
                  {/* Thumbnail */}
                  <img src={item.image} alt={item.name} className="cart-item-img" />

                  {/* Info */}
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>
                      Unit Price: ₹{price.finalPrice.toLocaleString('en-IN')}{' '}
                      <span style={{ fontSize: '0.75rem', color: '#059669' }}>
                        (incl. {item.gst}% GST)
                      </span>
                    </p>

                    {/* Quantity Controls: Increase & Decrease */}
                    <div className="cart-qty-controls">
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        title="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="qty-number">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        title="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Actions & Price */}
                  <div className="cart-item-actions">
                    <span className="cart-item-total">
                      ₹{itemTotal.toLocaleString('en-IN')}
                    </span>
                    <button
                      className="cart-item-remove"
                      onClick={() => onRemoveItem(item.id)}
                      title="Remove product"
                    >
                      <Trash2 size={14} />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer / Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total-row">
              <span className="cart-total-label">Cart Grand Total:</span>
              <span className="cart-total-amount">
                ₹{cartSummary.totalFinalPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              className="cart-checkout-btn"
              onClick={() => {
                onClose();
                onCheckoutAll();
              }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
