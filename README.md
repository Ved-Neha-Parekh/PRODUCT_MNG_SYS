## 📦 Project Summary

A full-stack web application built with Node.js, Express, and MongoDB to manage product inventory, track stock levels, and handle secure user authentication.

### 🎯 1. Goal

I built an **Inventory / Product Management System** where a shop owner can:

- Add products
- Edit products
- Delete products
- Manage stock

So the shop owner can easily control store inventory.

---

### 🛠️ 2. Tech Stack (Tools Used)

- **Backend:** Node.js + Express.js
- **Database:** MongoDB + Mongoose
- **Frontend:** EJS (Templating Engine) + SB Admin 2 Theme
- **Authentication:** Passport.js (Local Strategy)
- **File Uploads:** Multer (for product images)

These tools helped us create a real-world backend web application.

---

### 🚀 3. Features Completed

#### 🔐 Authentication

- Users can Register
- Users can Login
- Users can Logout
- Dashboard is **protected using middleware**  
  → No one can open dashboard without login

#### 📦 Inventory CRUD Operations

- **Create Product**
  - Name, Price, Stock, Category
  - Product Image Upload
- **View Products**
  - Product list shown in Dashboard Table
  - Total Product Count also shown
- **Update Product**
  - Edit product details like price & stock
- **Delete Product**
  - Remove product from database

#### 🧩 MVC Architecture

Project is structured into:

- Models
- Views
- Controllers
- Routes

This keeps code clean & professional.

---

### ⚙️ 4. What I Skipped (Future Scope)

I did not implement these (to keep project simple):

- 🔍 Search Functionality
- 📦 Advanced Inventory (Batch, Expiry etc.)
- ➕➖ Stock Update Buttons with AJAX
- 📧 Email Verification
- 👥 Role-Based System (Admin / Staff)

---

## 🔑 Demo User Login Credentials

These credentials are for testing and demo purposes.

### 👤 User Account

```
Email: user@gmail.com
Password: 123
```

You can use this account to log in and test the system.

## 👤 Developed By

**[Ved]**  
Full Stack Web Development Student
