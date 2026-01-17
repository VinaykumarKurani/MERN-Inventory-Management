# 📦 Inventory Management Dashboard

A full-stack **Inventory Management Dashboard** built as a task
assignment, showcasing **real-world backend architecture**, **data
visualization**, and a **modern admin-panel UI/UX**.

This project demonstrates **production-style backend + frontend
integration**, reusable UI components, and graceful **mock-data
fallback**, allowing the application to be reviewed without database
setup.

---

## ✨ Key Features

### 🔹 Inventory Overview Dashboard

- Total Products
- Total Stock Quantity
- Low Stock Alerts (threshold-based)
- Out-of-Stock Products
- Total Warehouse / Location Count

Displayed using **modern summary cards with icons and animations**.

---

### 🔹 Inventory Management

- View, add, edit, and delete inventory items
- Warehouse-linked stock management
- Hover-based action buttons with icons
- Stock status badges (low / healthy)
- Confirmation dialog for delete actions

Reusable UI components: - Modal - IconButton - ConfirmDialog

---

### 🔹 Inventory Movements

- Track IN / OUT / TRANSFER movements
- Warehouse-to-warehouse transfers
- Consistent table design with Inventory
- Shared modal & animation system

---

### 🔹 Analytics & Visualizations

- Inventory movement summary (IN / OUT / TRANSFER)
- Modern bar chart visualization
- Custom tooltips & legends
- Pastel color palette for clarity

---

### 🔹 Modern Admin UI / UX

- Fixed sidebar (non-scrolling)
- Scrollable content area
- Consistent modal animations
- Tailwind CSS design system
- Responsive admin layout

---

### 🔹 Authentication

- Modern login UI
- Error handling
- Design consistency with dashboard

---

## 🛠️ Tech Stack

### Backend

- Node.js
- Express.js
- MySQL
- REST APIs
- JWT Authentication

### Frontend

- React (Vite)
- Tailwind CSS
- Recharts
- Heroicons / Lucide
- Axios
- React Router

---

## 📁 Project Structure

backend/ - routes - controllers - services - middlewares - db

frontend/ - components - pages - layouts - services - mock

---

## 🚀 Getting Started

### Backend

cd backend\
npm install\
npm run dev

Configure database credentials in `.env`.

---

### Frontend

cd frontend\
npm install\
npm run dev

---

## 🧪 Mock Data Support

If backend APIs are unavailable: - Dashboard loads mock data - Charts &
tables remain functional - No database setup required

---

## 🔌 API Endpoints

### Inventory

- GET /api/inventory
- POST /api/inventory
- PUT /api/inventory/:id
- DELETE /api/inventory/:id

### Movements

- GET /api/inventory/movements
- GET /api/inventory/movements/summary

---

## 👤 Author

**Vinaykumar Kurani**\
Backend Developer \| Node.js \| Express \| MySQL \| React

---

## ✅ Notes for Reviewers

- Real-world admin dashboard patterns
- Clean architecture & reusable components
- Mock data for easy evaluation
