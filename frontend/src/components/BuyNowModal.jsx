import React, { useState } from 'react';
import { X, CheckCircle, AlertCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { calculatePriceDetails } from './ProductCard';

const BuyNowModal = ({
  isOpen,
  onClose,
  product,
  quantity = 1,
  onOrderSuccess,
}) => {
  if (!isOpen || !product) return null;

  // Form State
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
  });

  // Validation Errors
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Price Calculation
  const price = calculatePriceDetails(product.originalPrice, product.discount, product.gst);
  const totalPrice = price.finalPrice * quantity;

  // Validation function as required by project specs
  const validateForm = () => {
    const newErrors = {};

    // 1. Full Name: required, min 2 chars
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Full Name is required';
    } else if (formData.customerName.trim().length < 2) {
      newErrors.customerName = 'Name must be at least 2 characters';
    }

    // 2. Email Address: required, standard email regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required';
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. name@example.com)';
    }

    // 3. Phone Number: required, 10 digits
    const phonePattern = /^[0-9]{10}$/;
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
    } else if (!phonePattern.test(cleanPhone)) {
      newErrors.phone = 'Phone number must be a valid 10-digit mobile number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field error on typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Connect to Backend API to save in MongoDB
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerName: formData.customerName,
          email: formData.email,
          phone: formData.phone.replace(/\D/g, ''),
          productId: product.id,
          productName: product.name,
          productQuantity: quantity,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || (result.errors && result.errors.join(', ')) || 'Failed to place order');
      }

      // Order saved in MongoDB successfully!
      setConfirmedOrder(result.data);

      if (onOrderSuccess) {
        onOrderSuccess(result.data);
      }
    } catch (err) {
      console.error('Order submission error:', err);
      setServerError(err.message || 'Server communication error. Please check backend connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    setFormData({ customerName: '', email: '', phone: '' });
    setErrors({});
    setServerError('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="buynow-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h3>
            <ShoppingBag size={20} />
            <span>{confirmedOrder ? 'Order Confirmation' : 'Complete Your Purchase'}</span>
          </h3>
          <button className="modal-close-btn" onClick={handleClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {/* View 1: Order Confirmation Message after MongoDB storage */}
        {confirmedOrder ? (
          <div className="confirmation-card">
            <div className="success-badge-icon">
              <CheckCircle size={44} />
            </div>
            <h2>Order Placed Successfully!</h2>
            <p className="subtitle">
              Your order has been recorded in our MongoDB database. An invoice confirmation has been dispatched.
            </p>

            <div className="order-receipt-box">
              <div className="receipt-item">
                <span>Unique Order ID:</span>
                <strong>{confirmedOrder.orderId}</strong>
              </div>
              <div className="receipt-item">
                <span>Customer Name:</span>
                <strong>{confirmedOrder.customerName}</strong>
              </div>
              <div className="receipt-item">
                <span>Email Address:</span>
                <strong>{confirmedOrder.email}</strong>
              </div>
              <div className="receipt-item">
                <span>Phone Number:</span>
                <strong>+91 {confirmedOrder.phone}</strong>
              </div>
              <div className="receipt-item">
                <span>Product:</span>
                <strong>{confirmedOrder.productName} (Qty: {confirmedOrder.productQuantity})</strong>
              </div>
              <div className="receipt-item">
                <span>Total Amount Paid:</span>
                <span className="receipt-highlight">₹{confirmedOrder.finalPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="receipt-item">
                <span>Order Date:</span>
                <span>{new Date(confirmedOrder.orderDate).toLocaleString()}</span>
              </div>
            </div>

            <button className="btn-place-order" onClick={handleClose}>
              <span>Continue Shopping</span>
              <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          /* View 2: Customer Information Form */
          <div className="form-body">
            {/* Product Summary */}
            <div className="order-summary-box">
              <img src={product.image} alt={product.name} className="summary-thumb" />
              <div className="summary-details">
                <h4>{product.name}</h4>
                <p>Qty: {quantity} &bull; Category: {product.category}</p>
                <div className="summary-price-tag">
                  Total: ₹{totalPrice.toLocaleString('en-IN')}{' '}
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                    (incl. {product.discount}% off &amp; {product.gst}% GST)
                  </span>
                </div>
              </div>
            </div>

            {/* Server Error Alert if any */}
            {serverError && (
              <div style={{ background: '#fef2f2', border: '1px solid #f87171', color: '#b91c1c', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                <AlertCircle size={18} />
                <span>{serverError}</span>
              </div>
            )}

            {/* Customer Information Form */}
            <form onSubmit={handleSubmit} noValidate>
              {/* Full Name */}
              <div className="form-group">
                <label className="form-label">
                  Full Name <span className="req">*</span>
                </label>
                <input
                  type="text"
                  name="customerName"
                  className={`form-input ${errors.customerName ? 'input-error' : ''}`}
                  placeholder="e.g. Rahul Sharma"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                />
                {errors.customerName && (
                  <p className="error-msg">
                    <AlertCircle size={13} />
                    <span>{errors.customerName}</span>
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div className="form-group">
                <label className="form-label">
                  Email Address <span className="req">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  placeholder="e.g. rahul.sharma@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                {errors.email && (
                  <p className="error-msg">
                    <AlertCircle size={13} />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div className="form-group">
                <label className="form-label">
                  Phone Number <span className="req">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  maxLength={10}
                  className={`form-input ${errors.phone ? 'input-error' : ''}`}
                  placeholder="e.g. 9876543210 (10 digits)"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                {errors.phone && (
                  <p className="error-msg">
                    <AlertCircle size={13} />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn-place-order"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>Recording in MongoDB...</span>
                ) : (
                  <>
                    <span>PLACE ORDER (₹{totalPrice.toLocaleString('en-IN')})</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default BuyNowModal;
