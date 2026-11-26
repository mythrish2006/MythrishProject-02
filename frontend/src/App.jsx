import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cart from './components/Cart';
import BuyNowModal from './components/BuyNowModal';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';

function App() {
  const navigate = useNavigate();

  // Cart State (stored in localStorage for smooth session persistence)
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('mv_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');

  // Buy Now Modal State
  const [isBuyNowOpen, setIsBuyNowOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [buyNowQuantity, setBuyNowQuantity] = useState(1);

  // Trigger to refresh Orders table when an order is created
  const [orderRefreshTrigger, setOrderRefreshTrigger] = useState(0);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('mv_cart_items', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Could not save cart to local storage', e);
    }
  }, [cartItems]);

  // Total quantity count for Navbar SHOP badge
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Add to Cart handler
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });

    // Show temporary feedback toast
    setNotificationMsg(`Added "${product.name}" to cart!`);
    setTimeout(() => {
      setNotificationMsg('');
    }, 3000);
  };

  // Update quantity in cart
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Remove from cart
  const handleRemoveFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  // Open Buy Now modal for a single product
  const handleOpenBuyNow = (product, quantity = 1) => {
    setSelectedProduct(product);
    setBuyNowQuantity(quantity);
    setIsBuyNowOpen(true);
  };

  // Close Buy Now modal
  const handleCloseBuyNow = () => {
    setIsBuyNowOpen(false);
    setSelectedProduct(null);
    setBuyNowQuantity(1);
  };

  // Handle Checkout from Cart
  const handleCheckoutAll = () => {
    if (cartItems.length > 0) {
      // Pick the first item or consolidate
      const firstItem = cartItems[0];
      setSelectedProduct(firstItem);
      setBuyNowQuantity(firstItem.quantity);
      setIsBuyNowOpen(true);
    }
  };

  // When order is saved in MongoDB
  const handleOrderSuccess = (newOrder) => {
    // Refresh MongoDB orders table
    setOrderRefreshTrigger((prev) => prev + 1);

    // If item was in cart, remove it
    if (selectedProduct) {
      handleRemoveFromCart(selectedProduct.id);
    }
  };

  return (
    <div className="app-container">
      {/* 1. Responsive Navbar with Home, About, and Shop (Cart badge) */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 2. Main Page Content Routes */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products"
            element={
              <Products
                onAddToCart={handleAddToCart}
                onOpenBuyNow={handleOpenBuyNow}
                orderRefreshTrigger={orderRefreshTrigger}
                notificationMsg={notificationMsg}
              />
            }
          />
          <Route path="/about" element={<About />} />
          {/* Default catch-all */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* 3. Shopping Cart Drawer / Modal */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckoutAll={handleCheckoutAll}
      />

      {/* 4. Customer Information & Buy Now Modal (Saves to MongoDB) */}
      <BuyNowModal
        isOpen={isBuyNowOpen}
        onClose={handleCloseBuyNow}
        product={selectedProduct}
        quantity={buyNowQuantity}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* 5. Footer */}
      <Footer />
    </div>
  );
}

export default App;
