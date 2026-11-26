import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import OrdersTable from '../components/OrdersTable';
import { Search, Filter, ShoppingBag, CheckCircle } from 'lucide-react';

const Products = ({
  onAddToCart,
  onOpenBuyNow,
  orderRefreshTrigger,
  notificationMsg,
}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Load products from backend API (or fallback to built-in if backend loading)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/products');
        const data = await res.json();
        if (data.success && data.data) {
          setProducts(data.data);
        } else {
          throw new Error('Fallback to local catalog');
        }
      } catch (err) {
        console.warn('Loading default product catalog...', err);
        // Fallback default list of 12 categories if network latency
        setProducts(defaultProductsList);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Extract unique categories for filter chips
  const categories = ['All', ...new Set(products.map((p) => p.category))];

  // Filter products by search term and selected category
  const filteredProducts = products.filter((prod) => {
    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' || prod.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-page">
      {/* Hero Header & Filter Controls */}
      <div className="products-hero-bar">
        <div className="products-hero-content">
          <div>
            <span className="section-tag">MV SuperStore Catalog</span>
            <h1 className="section-title">Shop All 12 Product Categories</h1>
            <p className="section-subtitle" style={{ margin: 0 }}>
              Transparent pricing with real-time discount, GST, and final price breakdown.
              Click "Add to Cart" or "Buy Now" for instant checkout.
            </p>
          </div>

          {/* Quick Notification Toast when adding to cart */}
          {notificationMsg && (
            <div style={{
              background: '#dcfce7',
              border: '1px solid #86efac',
              color: '#15803d',
              padding: '0.65rem 1.25rem',
              borderRadius: '9999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.9rem',
              fontWeight: 700,
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              alignSelf: 'flex-start'
            }}>
              <CheckCircle size={18} />
              <span>{notificationMsg}</span>
            </div>
          )}

          {/* Search Bar & Category Chips */}
          <div className="filter-search-container">
            {/* Search Input */}
            <div className="search-input-box">
              <Search className="search-icon-pos" size={18} />
              <input
                type="text"
                placeholder="Search products by name, category, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Chips */}
            <div className="category-filter-chips">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="products-grid-container">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#64748b' }}>
            <h3>Loading MV SuperStore products...</h3>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#64748b' }}>
            <ShoppingBag size={48} style={{ opacity: 0.4, marginBottom: '1rem' }} />
            <h3>No products found matching "{searchQuery}"</h3>
            <p style={{ marginTop: '0.5rem' }}>Try searching another keyword or select "All".</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onBuyNow={onOpenBuyNow}
              />
            ))}
          </div>
        )}
      </div>

      {/* Live MongoDB Database Order Records Table */}
      <OrdersTable refreshTrigger={orderRefreshTrigger} />
    </div>
  );
};

// Default fallback product list if API is starting up
const defaultProductsList = [
  {
    id: 'prod-001',
    category: 'T-Shirts',
    name: 'Classic Organic Cotton Polo T-Shirt',
    description: 'Premium breathable 100% combed cotton t-shirt with ribbed collar, perfect for casual and semi-formal wear.',
    image: '/images/polo-tshirt.jpg',
    originalPrice: 999,
    discount: 15,
    gst: 12,
  },
  {
    id: 'prod-002',
    category: 'Formal Shirts',
    name: 'Executive Slim-Fit Cotton Formal Shirt',
    description: 'Crisp, wrinkle-resistant premium Oxford cotton formal shirt crafted for boardroom confidence.',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
    originalPrice: 1799,
    discount: 20,
    gst: 12,
  },
  {
    id: 'prod-003',
    category: 'Formal Pants',
    name: 'Tailored Fit Poly-Viscose Formal Trousers',
    description: 'Contemporary tapered formal trousers with expandable waistband and structured drape.',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80',
    originalPrice: 2199,
    discount: 25,
    gst: 12,
  },
  {
    id: 'prod-004',
    category: 'Buddha Statues',
    name: 'Meditating Brass Green Patina Buddha Idol',
    description: 'Handcrafted spiritual peace Buddha idol with antique finish, bringing tranquility to home & office.',
    image: 'https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?auto=format&fit=crop&w=800&q=80',
    originalPrice: 2499,
    discount: 18,
    gst: 18,
  },
  {
    id: 'prod-005',
    category: 'Key Chains',
    name: 'Solid Brass & Genuine Leather Luxury Key Chain',
    description: 'Heavy-duty aircraft-grade alloy carabiner with braided genuine leather loop and dual quick-release rings.',
    image: 'https://images.unsplash.com/photo-1614036417651-efe5912149d8?auto=format&fit=crop&w=800&q=80',
    originalPrice: 499,
    discount: 30,
    gst: 18,
  },
  {
    id: 'prod-006',
    category: 'Jewellery',
    name: '18K Gold Plated Emerald Pendant Necklace',
    description: 'Exquisite handcrafted statement pendant encrusted with brilliant Austrian crystals and emerald center stone.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    originalPrice: 3499,
    discount: 22,
    gst: 3,
  },
  {
    id: 'prod-007',
    category: 'Football',
    name: 'FIFA Certified Thermal Bonded Pro Match Football',
    description: 'Official size 5 match football engineered with aerodynamic grooving and zero-water absorption textured PU.',
    image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=800&q=80',
    originalPrice: 1599,
    discount: 15,
    gst: 18,
  },
  {
    id: 'prod-008',
    category: 'Cricket Bat',
    name: 'English Willow Grade-1 Professional Cricket Bat',
    description: 'Hand-selected premium English willow with massive sweet spot, contoured edges, and cane handle.',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
    originalPrice: 5999,
    discount: 20,
    gst: 18,
  },
  {
    id: 'prod-009',
    category: 'Shoes',
    name: 'Air-Cushioned Ultra-Breathable Running Shoes',
    description: 'Lightweight responsive athletic footwear featuring responsive foam cushioning and high-traction outsole.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    originalPrice: 3299,
    discount: 25,
    gst: 18,
  },
  {
    id: 'prod-010',
    category: 'Watches',
    name: 'Chronograph Stainless Steel Luxury Wristwatch',
    description: 'Japanese quartz movement timepiece with emerald green sunburst dial, sapphire crystal, and date display.',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
    originalPrice: 4499,
    discount: 30,
    gst: 18,
  },
  {
    id: 'prod-011',
    category: 'Wall Clocks',
    name: 'Modern Silent Sweep Nordic Wall Clock',
    description: '12-inch minimalist silent wall clock featuring wooden accents, anti-glare glass, and high-precision sweep.',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80',
    originalPrice: 1499,
    discount: 20,
    gst: 18,
  },
  {
    id: 'prod-012',
    category: 'Leather Wallets',
    name: 'RFID-Blocking Genuine Top-Grain Leather Wallet',
    description: 'Sleek bifold wallet crafted from full-grain hunter leather with 8 card slots, currency divider, and coin pocket.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    originalPrice: 1199,
    discount: 15,
    gst: 18,
  },
];

export default Products;
