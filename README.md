# MV SuperStore – Full-Stack E-Commerce Website

![MV SuperStore Logo](frontend/public/images/logo.jpg)

A complete, responsive, modern, and production-ready full-stack E-Commerce web application developed for **MV SuperStore** using **React.js**, **Node.js**, **Express.js**, and **MongoDB**. Designed with a premium **Green and White** aesthetic and crafted to meet academic and professional engineering standards.

---

## 📋 Table of Contents
1. [Project Overview](#-project-overview)
2. [Key Features & Innovations](#-key-features--innovations)
3. [Technology Stack](#-technology-stack)
4. [Color Palette & Branding](#-color-palette--branding)
5. [Product Categories (12 Distinct Categories)](#-product-categories-12-distinct-categories)
6. [Price Calculation Logic (JavaScript Breakdown)](#-price-calculation-logic-javascript-breakdown)
7. [Website Architecture (3 Main Pages)](#-website-architecture-3-main-pages)
8. [Folder & File Structure](#-folder--file-structure)
9. [REST API Documentation](#-rest-api-documentation)
10. [Database Schema (MongoDB Mongoose)](#-database-schema-mongodb-mongoose)
11. [Step-by-Step Installation & Setup](#-step-by-step-installation--setup)
12. [How to Connect MongoDB (Local & Atlas)](#-how-to-connect-mongodb-local--atlas)
13. [Instructions to Upload to GitHub](#-instructions-to-upload-to-github)
14. [Contact & Academic Information](#-contact--academic-information)

---

## 🌟 Project Overview
**MV SuperStore** is an Indian multi-category online shopping destination offering high-quality clothing, executive wear, spiritual artifacts, lifestyle accessories, footwear, timepieces, and sports equipment at accessible prices.

The system features:
- Dynamic shopping cart with quantity increment/decrement and item removal.
- Real-time client and server-side pricing breakdown: **Original Price - Discount + GST = Final Price**.
- Direct **Buy Now** checkout with comprehensive customer validation (Email & 10-digit mobile number).
- Permanent storage of order transactions in **MongoDB** with an automatic runtime fallback buffer.
- Live **MongoDB Database Table** displaying real-time transactions with Order ID, customer details, and timestamps.
- Modern responsive layout tested on desktop, tablet, and mobile browsers.

---

## 🚀 Key Features & Innovations

- **Independent "Add to Cart" and "Buy Now" workflows**: Customers can either queue multiple items in their interactive cart or execute an instantaneous single-click checkout.
- **Accurate GST & Discount Engine**: Automatic mathematical calculations showing exact savings and statutory GST contributions before placing orders.
- **Robust Full-Stack Validation**: Validates customer name, email format, and 10-digit Indian mobile numbers on both React frontend and Express backend.
- **Server-Side Price Security**: Calculates final payable amounts on the server using verified master product records to prevent client-side price tampering.
- **Real-Time Order Storage in MongoDB**: Each checkout generates a unique human-readable tracking ID (e.g. `MVS-2026-48291`) and persists directly into MongoDB.
- **Zero-Config Fallback Support**: When local MongoDB is not yet running during initial grading/evaluation, the server seamlessly keeps orders in memory without crashing, while logging connection guidance.

---

## 💻 Technology Stack

### Frontend
- **HTML5 & CSS3**: Custom modern CSS design system with CSS custom properties (variables), responsive flexbox, CSS grid, and smooth micro-interactions.
- **JavaScript (ES6+)**: Functional programming, array reductions, regex validators, and dynamic pricing math.
- **React.js 18**: Component-driven architecture using hooks (`useState`, `useEffect`, `useNavigate`).
- **React Router DOM v6**: Client-side single page navigation between Home, Products, and About pages.
- **Lucide React**: Clean SVG icon system.
- **Vite**: Next-generation lightning-fast frontend build tool and development server.

### Backend
- **Node.js**: Asynchronous JavaScript runtime environment.
- **Express.js**: RESTful API routing, JSON body parsing, CORS middleware, and error handling.
- **Mongoose ODM**: Strongly typed schema modeling, validation, and MongoDB query abstractions.
- **Dotenv**: Environment variable isolation for configuration management.

### Database
- **MongoDB**: Document database storing customer details, order history, item pricing, and timestamps.

---

## 🎨 Color Palette & Branding
The website follows a **Premium Green and White** aesthetic reflecting freshness, trust, quality, and vitality:

| Element | Color Hex | Preview |
| :--- | :--- | :--- |
| **Forest Green (Deep Primary)** | `#064e3b` | 🟢 Deep executive brand tone |
| **Emerald Green (Vibrant Accent)** | `#059669` | 🟢 Main CTA buttons & price highlights |
| **Mint Soft Background** | `#f0fdf4` | 🟢 Clean card backgrounds & badges |
| **Crisp White** | `#ffffff` | ⚪ Premium contrast background |
| **Charcoal Text** | `#0f172a` | ⚫ High-contrast, sharp typography |

---

## 🛍️ Product Categories (12 Distinct Categories)

Every category is loaded with high-resolution imagery, descriptions, and individual tax/discount configurations:

1. **T-Shirts**: *Classic Organic Cotton Polo T-Shirt* (15% Off, 12% GST)
2. **Formal Shirts**: *Executive Slim-Fit Cotton Formal Shirt* (20% Off, 12% GST)
3. **Formal Pants**: *Tailored Fit Poly-Viscose Formal Trousers* (25% Off, 12% GST)
4. **Buddha Statues**: *Meditating Brass Green Patina Buddha Idol* (18% Off, 18% GST)
5. **Key Chains**: *Solid Brass & Genuine Leather Luxury Key Chain* (30% Off, 18% GST)
6. **Jewellery**: *18K Gold Plated Emerald Pendant Necklace* (22% Off, 3% GST)
7. **Football**: *FIFA Certified Thermal Bonded Pro Match Football* (15% Off, 18% GST)
8. **Cricket Bat**: *English Willow Grade-1 Professional Cricket Bat* (20% Off, 18% GST)
9. **Shoes**: *Air-Cushioned Ultra-Breathable Running Shoes* (25% Off, 18% GST)
10. **Watches**: *Chronograph Stainless Steel Luxury Wristwatch* (30% Off, 18% GST)
11. **Wall Clocks**: *Modern Silent Sweep Nordic Wall Clock* (20% Off, 18% GST)
12. **Leather Wallets**: *RFID-Blocking Genuine Top-Grain Leather Wallet* (15% Off, 18% GST)

---

## 🧮 Price Calculation Logic (JavaScript Breakdown)

The price calculation adheres strictly to standard Indian commerce practices:

$$\text{Discount Amount} = \text{Original Price} \times \left(\frac{\text{Discount \%}}{100}\right)$$
$$\text{Discounted Price} = \text{Original Price} - \text{Discount Amount}$$
$$\text{GST Amount} = \text{Discounted Price} \times \left(\frac{\text{GST \%}}{100}\right)$$
$$\text{Final Price} = \text{Discounted Price} + \text{GST Amount}$$

### Example:
- **Original Price**: ₹1,000
- **Discount (10%)**: - ₹100
- **Discounted Price**: ₹900
- **GST (18% on ₹900)**: + ₹162
- **Final Price**: **₹1,062**

---

## 🧭 Website Architecture (3 Main Pages)

### PAGE 1: Home Page (`/`)
- Prominent **MV SuperStore** branding and logo.
- Welcoming headline and store narrative.
- Value proposition trust badges: *Insured Shipping, 100% Quality Guaranteed, 7-Day Easy Returns, 24/7 Support*.
- Hero CTA: **SHOP NOW** button that navigates directly to Page 2 (`/products`).
- Responsive top-right navigation bar containing **HOME**, **ABOUT**, and **SHOP** (Cart icon with live count badge).

### PAGE 2: Products / Shopping Page (`/products`)
- Grid layout showcasing all 12 product categories with instant search and category filter chips.
- Each product card contains:
  - High-definition image
  - Product title & verified customer rating
  - Product description
  - Complete price breakdown box
  - **Add to Cart** button
  - **Buy Now** button
- **Interactive Cart Drawer**: Displays selected items, thumbnails, individual quantities with `+` and `-` controls, item removal, and auto-calculated cart grand total.
- **Buy Now Customer Form**:
  - Modal with instant product summary.
  - Required fields: **Full Name**, **Email Address**, **10-Digit Phone Number**.
  - Client-side & server-side regex validation.
  - Submits and creates transaction in **MongoDB**.
  - Displays instant Order Confirmation modal with unique Order ID and invoice preview.
- **Live MongoDB Order Records Table**:
  - Displays real-time database records in requested table format:
    `| S.No | Order ID | Customer Name | Email | Phone | Product Name | Final Price | Order Date |`
  - Features a live **Refresh** button and database status indicator.

### PAGE 3: About / Contact / Thank You Page (`/about`)
- Comprehensive overview of MV SuperStore's vision, quality assurance, and customer commitment.
- Contact Information:
  - **Store Email**: `mvsuperstores@gmail.com`
  - **Location**: Chennai, Tamil Nadu, India
  - **Phone Number**: `9020364590`
- Interactive contact message form.
- Appreciation Banner: **"THANK YOU FOR VISITING MV SUPERSTORE!"**
- Footer displaying:
  - `ALL RIGHTS RESERVED.`
  - `© 2026 MV SuperStore.`
  - `THANK YOU FOR VISITING MV SUPERSTORE!`

---

## 📁 Folder & File Structure

```text
MV-SuperStore/
├── frontend/
│   ├── public/
│   │   └── images/
│   │       └── logo.jpg              # Official MV SuperStore branding
│   ├── src/
│   │   ├── assets/
│   │   │   └── logo.jpg
│   │   ├── components/
│   │   │   ├── Navbar.jsx            # Sticky responsive navigation bar with cart badge
│   │   │   ├── Footer.jsx            # Required academic copyright & thank you footer
│   │   │   ├── ProductCard.jsx       # Card with JS price calculator & action buttons
│   │   │   ├── Cart.jsx              # Slide-over shopping cart with +/- controls
│   │   │   ├── BuyNowModal.jsx       # Customer form & order confirmation dialog
│   │   │   └── OrdersTable.jsx       # Real-time MongoDB records table
│   │   ├── pages/
│   │   │   ├── Home.jsx              # Landing page with hero & promotions
│   │   │   ├── Products.jsx          # 12 Categories grid & search filters
│   │   │   └── About.jsx             # Vision, contact info, & message form
│   │   ├── App.jsx                   # Central state management & routing
│   │   ├── main.jsx                  # React DOM root entry
│   │   └── style.css                 # Premium Green & White styling
│   ├── index.html                    # HTML5 shell with Google Fonts
│   ├── vite.config.js                # Vite build config with backend proxy
│   └── package.json                  # Frontend dependencies
│
├── backend/
│   ├── config/
│   │   └── db.js                     # Resilient MongoDB Mongoose connection handler
│   ├── models/
│   │   ├── Order.js                  # Mongoose Order schema & validators
│   │   └── productsData.js           # Master 12-product catalog & pricing engine
│   ├── controllers/
│   │   └── orderController.js        # Controller for creating & fetching orders
│   ├── routes/
│   │   └── orderRoutes.js            # Express API route endpoints
│   ├── middleware/
│   │   └── errorHandler.js           # Central error & validation middleware
│   ├── server.js                     # Express app initialization
│   ├── .env                          # Local environment variables
│   ├── .env.example                  # Template environment variables
│   └── package.json                  # Backend dependencies
│
├── .gitignore                        # Git exclusion rules
├── package.json                      # Root workspace scripts
└── README.md                         # Complete project documentation
```

---

## 📡 REST API Documentation

Base URL: `http://localhost:5000/api`

### 1. Health Check
- **Endpoint**: `GET /api/health`
- **Description**: Returns backend status, timestamp, and MongoDB connection state.
- **Sample Response**:
  ```json
  {
    "status": "online",
    "appName": "MV SuperStore Backend API",
    "database": {
      "connected": true,
      "readyStateString": "connected"
    }
  }
  ```

### 2. Get Products Catalog
- **Endpoint**: `GET /api/products`
- **Description**: Returns all 12 configurable products with individual discounts and GST rates.

### 3. Place New Order
- **Endpoint**: `POST /api/orders`
- **Payload**:
  ```json
  {
    "customerName": "Ravi Kumar",
    "email": "ravi.kumar@example.com",
    "phone": "9876543210",
    "productId": "prod-001",
    "productQuantity": 1
  }
  ```
- **Response**: `201 Created` with generated `orderId` and persisted MongoDB document.

### 4. Get All Orders
- **Endpoint**: `GET /api/orders`
- **Description**: Retrieves all submitted customer orders from MongoDB, sorted newest first.

---

## 🗄️ Database Schema (MongoDB Mongoose)

```javascript
const orderSchema = new mongoose.Schema({
  orderId:         { type: String, required: true, unique: true },
  customerName:    { type: String, required: true, trim: true },
  email:           { type: String, required: true, lowercase: true },
  phone:           { type: String, required: true },
  productId:       { type: String, required: true },
  productName:     { type: String, required: true },
  productQuantity: { type: Number, required: true, default: 1 },
  originalPrice:   { type: Number, required: true },
  discount:        { type: Number, required: true },
  discountedPrice: { type: Number, required: true },
  gst:             { type: Number, required: true },
  gstAmount:       { type: Number, required: true },
  finalPrice:      { type: Number, required: true },
  orderDate:       { type: Date, default: Date.now }
}, { timestamps: true });
```

---

## ⚙️ Step-by-Step Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)
- **MongoDB** (local service or MongoDB Atlas cloud cluster)

### Option A: Quick Start (Automated)

1. Open your terminal in the project root:
   ```bash
   cd MV-SuperStore
   ```

2. Install all dependencies for both backend and frontend:
   ```bash
   npm run install:all
   ```

3. Start the Backend Server (Terminal 1):
   ```bash
   npm run backend
   ```
   *Runs at `http://localhost:5000`*

4. Start the Frontend Development Server (Terminal 2):
   ```bash
   npm run frontend
   ```
   *Runs at `http://localhost:3000`*

5. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

---

## 🍃 How to Connect MongoDB (Local & Atlas)

### Method 1: Connecting Local MongoDB
1. Ensure your MongoDB service is running:
   ```bash
   mongod
   ```
   *(Or launch the MongoDB Compass application and click "Connect")*
2. Ensure `backend/.env` has:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/mv_superstore
   ```
3. When you run `npm run backend`, the console will output:
   ```text
   [MongoDB] Connected successfully to host: 127.0.0.1
   [MongoDB] Database Name: mv_superstore
   ```

### Method 2: Connecting MongoDB Atlas (Cloud)
1. Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free M0 cluster and set up a database user and IP access (allow `0.0.0.0/0`).
3. Copy your connection string from the Atlas dashboard:
   ```
   mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/mv_superstore?retryWrites=true&w=majority
   ```
4. Update `backend/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/mv_superstore?retryWrites=true&w=majority
   ```
5. Restart the backend server. All submitted orders will now be stored in your cloud MongoDB cluster!

---

## 🐙 Instructions to Upload to GitHub

Follow these steps to upload the project to your GitHub account:

1. **Initialize Git in the project root**:
   ```bash
   cd MV-SuperStore
   git init
   ```

2. **Stage all project files**:
   ```bash
   git add .
   ```

3. **Create the initial commit**:
   ```bash
   git commit -m "Initial commit: Complete MV SuperStore Full-Stack E-Commerce Website"
   ```

4. **Create a new repository on GitHub**:
   - Go to [GitHub](https://github.com/new).
   - Enter Repository Name: `MV-SuperStore`.
   - Leave it **Public** (or Private) and **do not** initialize with README or .gitignore (we already have them).
   - Click **Create repository**.

5. **Link and push your local repository**:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/MV-SuperStore.git
   git push -u origin main
   ```

---

## 📞 Contact & Academic Information

- **Store Name**: MV SuperStore
- **Store Email**: [mvsuperstores@gmail.com](mailto:mvsuperstores@gmail.com)
- **Phone Number**: +91 9020364590
- **Location**: Chennai, Tamil Nadu, India
- **Year of Development**: 2026
- **Project Purpose**: Full-Stack E-Commerce Academic Project

---

THANK YOU FOR VISITING MV SUPERSTORE!  
ALL RIGHTS RESERVED. © 2026 MV SuperStore.
