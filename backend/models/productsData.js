/**
 * Master product catalog for MV SuperStore
 * Configurable pricing, discount rates, and GST rates for 12 categories
 */

const products = [
  {
    id: 'prod-001',
    category: 'T-Shirts',
    name: 'Classic Organic Cotton Polo T-Shirt',
    description: 'Premium breathable 100% combed cotton t-shirt with ribbed collar, perfect for casual and semi-formal wear.',
    image: '/images/polo-tshirt.jpg',
    originalPrice: 999,
    discount: 15, // 15% discount
    gst: 12,       // 12% GST for apparel
    inStock: true,
    rating: 4.8,
    reviewsCount: 142
  },
  {
    id: 'prod-002',
    category: 'Formal Shirts',
    name: 'Executive Slim-Fit Cotton Formal Shirt',
    description: 'Crisp, wrinkle-resistant premium Oxford cotton formal shirt crafted for boardroom confidence and all-day comfort.',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
    originalPrice: 1799,
    discount: 20, // 20% discount
    gst: 12,       // 12% GST
    inStock: true,
    rating: 4.7,
    reviewsCount: 98
  },
  {
    id: 'prod-003',
    category: 'Formal Pants',
    name: 'Tailored Fit Poly-Viscose Formal Trousers',
    description: 'Contemporary tapered formal trousers with expandable waistband and structured drape for executive attire.',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80',
    originalPrice: 2199,
    discount: 25, // 25% discount
    gst: 12,       // 12% GST
    inStock: true,
    rating: 4.6,
    reviewsCount: 84
  },
  {
    id: 'prod-004',
    category: 'Buddha Statues',
    name: 'Meditating Brass Green Patina Buddha Idol',
    description: 'Handcrafted spiritual peace Buddha idol with antique finish, bringing tranquility and positive energy to home & office.',
    image: 'https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?auto=format&fit=crop&w=800&q=80',
    originalPrice: 2499,
    discount: 18, // 18% discount
    gst: 18,       // 18% GST for handicrafts
    inStock: true,
    rating: 4.9,
    reviewsCount: 215
  },
  {
    id: 'prod-005',
    category: 'Key Chains',
    name: 'Solid Brass & Genuine Leather Luxury Key Chain',
    description: 'Heavy-duty aircraft-grade alloy carabiner with braided genuine leather loop and dual quick-release split rings.',
    image: 'https://images.unsplash.com/photo-1614036417651-efe5912149d8?auto=format&fit=crop&w=800&q=80',
    originalPrice: 499,
    discount: 30, // 30% discount
    gst: 18,       // 18% GST
    inStock: true,
    rating: 4.5,
    reviewsCount: 67
  },
  {
    id: 'prod-006',
    category: 'Jewellery',
    name: '18K Gold Plated Emerald Pendant Necklace',
    description: 'Exquisite handcrafted statement pendant encrusted with brilliant Austrian crystals and emerald center stone.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    originalPrice: 3499,
    discount: 22, // 22% discount
    gst: 3,        // 3% GST for jewellery
    inStock: true,
    rating: 4.9,
    reviewsCount: 178
  },
  {
    id: 'prod-007',
    category: 'Football',
    name: 'FIFA Certified Thermal Bonded Pro Match Football',
    description: 'Official size 5 match football engineered with aerodynamic grooving and zero-water absorption textured PU leather.',
    image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=800&q=80',
    originalPrice: 1599,
    discount: 15, // 15% discount
    gst: 18,       // 18% GST for sports goods
    inStock: true,
    rating: 4.8,
    reviewsCount: 130
  },
  {
    id: 'prod-008',
    category: 'Cricket Bat',
    name: 'English Willow Grade-1 Professional Cricket Bat',
    description: 'Hand-selected premium English willow with massive sweet spot, contoured edges, and multi-piece cane handle.',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
    originalPrice: 5999,
    discount: 20, // 20% discount
    gst: 18,       // 18% GST
    inStock: true,
    rating: 4.9,
    reviewsCount: 310
  },
  {
    id: 'prod-009',
    category: 'Shoes',
    name: 'Air-Cushioned Ultra-Breathable Running Shoes',
    description: 'Lightweight responsive athletic footwear featuring responsive foam cushioning and high-traction rubber outsole.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    originalPrice: 3299,
    discount: 25, // 25% discount
    gst: 18,       // 18% GST
    inStock: true,
    rating: 4.7,
    reviewsCount: 245
  },
  {
    id: 'prod-010',
    category: 'Watches',
    name: 'Chronograph Stainless Steel Luxury Wristwatch',
    description: 'Japanese quartz movement timepiece with emerald green sunburst dial, sapphire crystal glass, and date display.',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80',
    originalPrice: 4499,
    discount: 30, // 30% discount
    gst: 18,       // 18% GST
    inStock: true,
    rating: 4.9,
    reviewsCount: 189
  },
  {
    id: 'prod-011',
    category: 'Wall Clocks',
    name: 'Modern Silent Sweep Nordic Wall Clock',
    description: '12-inch minimalist silent wall clock featuring wooden accents, anti-glare glass cover, and high-precision sweep.',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80',
    originalPrice: 1499,
    discount: 20, // 20% discount
    gst: 18,       // 18% GST
    inStock: true,
    rating: 4.6,
    reviewsCount: 76
  },
  {
    id: 'prod-012',
    category: 'Leather Wallets',
    name: 'RFID-Blocking Genuine Top-Grain Leather Wallet',
    description: 'Sleek bifold wallet crafted from full-grain hunter leather with 8 card slots, currency divider, and coin pocket.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    originalPrice: 1199,
    discount: 15, // 15% discount
    gst: 18,       // 18% GST
    inStock: true,
    rating: 4.8,
    reviewsCount: 160
  }
];

/**
 * Calculate pricing breakdown accurately
 */
function calculateProductPrice(product, quantity = 1) {
  const qty = Math.max(1, parseInt(quantity, 10) || 1);
  const originalTotal = Math.round(product.originalPrice * qty * 100) / 100;
  
  // Discount
  const discountRate = product.discount || 0;
  const discountAmount = Math.round((originalTotal * (discountRate / 100)) * 100) / 100;
  const discountedPrice = Math.round((originalTotal - discountAmount) * 100) / 100;
  
  // GST calculated on discounted price
  const gstRate = product.gst || 0;
  const gstAmount = Math.round((discountedPrice * (gstRate / 100)) * 100) / 100;
  
  // Final Price
  const finalPrice = Math.round((discountedPrice + gstAmount) * 100) / 100;

  return {
    originalPrice: originalTotal,
    unitOriginalPrice: product.originalPrice,
    discount: discountRate,
    discountAmount,
    discountedPrice,
    gst: gstRate,
    gstAmount,
    finalPrice,
    quantity: qty
  };
}

// Enhance each product with calculated pricing preview for quantity = 1
const computedProducts = products.map((p) => {
  const calc = calculateProductPrice(p, 1);
  return {
    ...p,
    discountedPrice: calc.discountedPrice,
    gstAmount: calc.gstAmount,
    finalPrice: calc.finalPrice
  };
});

module.exports = {
  products: computedProducts,
  rawProducts: products,
  calculateProductPrice
};
