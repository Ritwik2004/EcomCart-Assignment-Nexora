🛍️ Full Stack E-Commerce Web App

A modern, responsive e-commerce platform built with the MERN stack (MongoDB, Express.js, React.js, Node.js) that delivers a seamless online shopping experience with real-time cart management, secure authentication, and an intuitive user interface.
This project demonstrates full-stack development capabilities with a focus on user experience, performance optimization, and scalable architecture suitable for real-world e-commerce applications.

## 📸 Screenshots
### 🏠 Home Page
![Home Page](./SS/AddingCart.png)

### 🛒 Cart Page
![Cart Page](./SS/Cart.png)

### 🛍️ check out Cart
![Products Page](./SS/checkout.png)

🚀 Features
🧑‍💻 Frontend (React + Tailwind CSS)

Responsive and minimal UI built with React & Tailwind CSS

Dynamic Navbar that adapts between Product and Cart routes

Beautifully designed Product cards

Instant feedback — Add to Cart / Remove from Cart button toggles automatically

Modern layout with smooth spacing and grid display

React Hooks for state management (useState, useEffect)

⚙️ Backend (Node.js + Express)

RESTful APIs for products and cart management

User authentication with JWT

Add / Remove / Fetch cart items in real-time

Checkout system with a dynamic receipt generation

Secure API routes with authorization middleware

🧠 Database (MongoDB)

Stores user data, products, and cart items

Efficient query handling for real-time updates

🛠️ Tech Stack
Layer	Technology
Frontend	React.js, Tailwind CSS
Backend	Node.js, Express.js
Database	MongoDB
Auth	JSON Web Token (JWT)
API Handling	Axios
📁 Folder Structure
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── CartItem.jsx
│   │   │   └── CheckoutModal.jsx
│   │   ├── pages/
│   │   │   ├── Products.js
│   │   │   └── Cart.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── Api.js
│   │   └── App.jsx
│   └── index.js
│
└── backend/
    ├── models/
    ├── routes/
    ├── controllers/
    ├── middleware/
    ├── db_connection.js
    └── server.js

⚡ API Endpoints
Method	Endpoint	Description
GET	/products	Fetch all products
POST	/cart/addCart	Add item to cart
GET	/cart/getCart	Get all cart items
DELETE	/cart/removeCart/:id	Remove specific cart item
GET	/cart/checkout	Generate checkout receipt
🧩 Setup Instructions
🔹 Frontend
cd frontend
npm install
npm run dev

🔹 Backend
cd backend
npm install
node server.js

🔹 Environment Variables

Create a .env file in the backend directory:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

🧾 Key Highlights

Clean and modular codebase

User-friendly responsive interface

Dynamic cart handling

Real-time UI updates

Scalable backend design

👨‍💻 Author

Ritwik Kundu
💼 B.Tech in Information Technology
💻 Passionate Full-Stack Developer | MERN Enthusiast
📧 ritwikkundu@example.com
 (replace with your real email)
🌐 LinkedIn Profile
 (optional)

⭐ Show Your Support

If you like this project, please ⭐ star this repository — it motivates me to build more awesome projects like this!