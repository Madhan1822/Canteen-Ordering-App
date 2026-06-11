# 🍽️ KCT Canteen Ordering System

> A full-stack web application for digital canteen management at Kumaraguru College of Technology, enabling students to browse menus, place orders, and track order status in real time — eliminating physical queues and manual record-keeping.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [User Roles](#user-roles)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [Team](#team)

---

## Overview

The **KCT Canteen Ordering System** is a final-year project that modernises the campus canteen experience. Students can log in, browse a categorised menu, add items to their cart, and place orders — all from their browser. The canteen admin dashboard receives orders instantly, updates status (Pending → Preparing → Ready → Completed), and tracks daily revenue through built-in analytics.

### Problem Solved

| Before | After |
|--------|-------|
| Long physical queues during lunch hours | Orders placed online, food ready on arrival |
| Manual order-taking prone to errors | Digital orders with confirmed item details |
| No revenue tracking for canteen staff | Real-time stats dashboard with charts |
| Students unaware of order status | Live status updates (Pending → Ready) |

---

## Features

### Student (User) Features
- 🔐 Secure registration and JWT-based login
- 🍴 Browse full menu with search, category, and price filters
- 🛒 Add to cart with quantity controls
- 📝 Add special instructions to orders
- ✅ Place orders with server-side price verification
- 📦 View full order history with status tracking
- ❌ Cancel pending orders
- 👤 Edit profile (name, phone number)

### Admin Features
- 📋 View all orders in real-time (auto-refreshes every 30 seconds)
- 🔄 Update order status: Pending → Preparing → Ready → Completed
- 🔍 Filter orders by status
- ➕ Add new menu items with image, category, description
- ✏️ Edit existing menu items inline
- 🗑️ Delete menu items
- 📊 Analytics dashboard: total orders, users, revenue, status breakdown
- 📉 Visual charts (bar + pie) powered by Recharts

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose ODM |
| Auth | JWT (JSON Web Tokens), bcryptjs |
| Styling | Custom CSS (design system with CSS variables) |
| Dev Tools | concurrently, nodemon |

---

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      CLIENT (React)                       │
│  ┌──────────┐  ┌───────────┐  ┌────────────────────┐    │
│  │   Pages  │  │ Components│  │  Context (AuthCtx) │    │
│  └────┬─────┘  └─────┬─────┘  └────────┬───────────┘    │
│       └──────────────┴─────────────────┘                  │
│                  services/api.js (Axios)                   │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP / REST
┌────────────────────────▼────────────────────────────────┐
│                   SERVER (Express.js)                     │
│  ┌─────────────┐  ┌────────────┐  ┌──────────────────┐  │
│  │ userRoutes  │  │ menuRoutes │  │  orderRoutes     │  │
│  │ /api/login  │  │ /api/menu  │  │  /api/orders     │  │
│  │ /api/register│  └────────────┘  └──────────────────┘  │
│  └─────────────┘  ┌──────────────────────────────────┐  │
│                   │  adminRoutes /api/admin/*          │  │
│  ┌─────────────────────────────────────────────────┐  │  │
│  │       authMiddleware (verifyToken, verifyAdmin)  │  │  │
│  └─────────────────────────────────────────────────┘  │  │
└────────────────────────┬────────────────────────────────┘
                         │ Mongoose
┌────────────────────────▼────────────────────────────────┐
│                   MongoDB Database                        │
│         users │ menus │ orders                            │
└─────────────────────────────────────────────────────────┘
```

---

## Project Structure

```
CanteenApp/
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT verification middleware
│   ├── models/
│   │   ├── User.js              # User schema with bcrypt hashing
│   │   ├── Menu.js              # Menu item schema with category
│   │   └── Order.js             # Order schema with totalAmount
│   ├── routes/
│   │   ├── userRoutes.js        # Auth (register, login, profile)
│   │   ├── menuRoutes.js        # Menu CRUD (public GET, admin write)
│   │   ├── orderRoutes.js       # User order placement & history
│   │   └── adminRoutes.js       # Admin order management & stats
│   ├── server.js                # Express app entry point
│   ├── .env.example             # Environment variable template
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── kct-logo.png
│   │   └── no-image.png
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.js   # Global auth state (React Context)
│   │   ├── services/
│   │   │   └── api.js           # Centralised Axios API client
│   │   ├── styles/
│   │   │   └── global.css       # Full design system (CSS variables)
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Navbar.jsx       # Role-aware responsive navbar
│   │   │   ├── Footer.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Landing page
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── MenuPage.jsx     # Browse + filter + cart management
│   │   │   ├── CartPage.jsx     # Cart review + order placement
│   │   │   ├── UserOrders.jsx   # Order history + cancel
│   │   │   ├── EditProfile.jsx
│   │   │   ├── AdminOrders.jsx  # Live order management table
│   │   │   ├── AdminMenu.jsx    # Menu CRUD interface
│   │   │   ├── AdminStats.jsx   # Analytics with Recharts
│   │   │   └── NotFound.jsx
│   │   ├── App.js               # Router + layout
│   │   └── index.js
│   └── package.json
│
├── package.json                 # Root — runs both with concurrently
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** v16 or higher
- **MongoDB** (local installation or [MongoDB Atlas](https://www.mongodb.com/atlas) free cluster)
- **npm** v8+

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/your-username/kct-canteen-app.git
cd kct-canteen-app
```

**2. Set up environment variables**
```bash
cp backend/.env.example backend/.env
```
Open `backend/.env` and fill in your values:
```env
MONGO_URI=mongodb://localhost:27017/canteen_db
JWT_SECRET=your_super_secret_key_change_this
PORT=5000
CLIENT_ORIGIN=http://localhost:3000
```

**3. Install all dependencies**
```bash
npm run install:all
```

**4. Start development servers**
```bash
npm run dev
```

This starts:
- **Backend** on `http://localhost:5000`
- **Frontend** on `http://localhost:3000`

### Creating an Admin Account

Register normally through the UI and select **"Canteen Admin"** as the account type, or insert directly via MongoDB:
```js
// In mongo shell
db.users.updateOne({ email: "admin@kct.ac.in" }, { $set: { role: "admin" } })
```

---

## API Reference

### Authentication
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/register` | Public | Register new user |
| POST | `/api/login` | Public | Login, returns JWT |
| GET | `/api/profile` | Auth | Get own profile |
| PUT | `/api/profile` | Auth | Update name/phone |

### Menu
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/menu` | Public | Fetch all menu items |
| POST | `/api/menu` | Admin | Add a new item |
| PUT | `/api/menu/:id` | Admin | Update an item |
| DELETE | `/api/menu/:id` | Admin | Delete an item |

### Orders (User)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/orders` | User | Get my orders |
| POST | `/api/orders` | User | Place a new order |
| PATCH | `/api/orders/:id/cancel` | User | Cancel pending order |

### Admin
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/admin/orders` | Admin | Get all orders |
| PATCH | `/api/admin/orders/:id` | Admin | Update order status |
| GET | `/api/admin/stats` | Admin | Dashboard statistics |

---

## User Roles

### Student / User
- Can register, login, view menu, manage cart
- Place and cancel orders
- View personal order history

### Canteen Admin
- All admin-only routes accessible
- Manage entire menu (CRUD)
- View and update all orders
- Access analytics dashboard

---

## Future Enhancements

- 🔔 **Push notifications** — browser notifications when order is Ready
- 💳 **Wallet system** — prepaid canteen balance with top-up
- 📱 **Progressive Web App (PWA)** — installable on mobile
- 🤖 **Meal recommendations** — suggest items based on order history
- 📅 **Pre-order scheduling** — order in advance for a specific time slot
- 📲 **QR code pickup** — unique QR per order for contactless collection
- 🖨️ **Receipt printing** — generate printable order receipts for canteen counter

---

## Team

| Name | Role |
|------|------|
| [Your Name] | Full Stack Developer |
| [Team Member 2] | Frontend Developer |
| [Team Member 3] | Backend & Database |
| [Guide Name] | Project Guide |

**Department:** Computer Science and Engineering  
**Institution:** Kumaraguru College of Technology, Coimbatore  
**Academic Year:** 2025 – 2026

---

## License

This project is developed as an academic final-year project for educational purposes.

---

> Built with ❤️ by KCT CSE students
