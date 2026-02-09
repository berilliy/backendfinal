## Project Description

This is a complete e-commerce application built with a modern tech stack. The frontend is a clean, responsive web interface where customers can shop, and the backend handles all the logic for user authentication, product management, orders, and reviews.

**What it does:**
- Users can register and log in with JWT authentication
- Browse products and add them to cart
- Place orders from their cart
- View their order history
- Write reviews for products they ordered
- Products are stored in MongoDB and never deleted after ordering

**Tech Stack:**
- **Frontend:** HTML, CSS, JavaScript, Bootstrap, jQuery
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Atlas)
- **Authentication:** JWT (JSON Web Tokens)

## 🗂️ Project Structure

```
backend/final/
├── assignment3/              # Backend application
│   ├── app.js               # Main Express app
│   ├── controllers/         # Business logic
│   │   ├── userController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── reviewController.js
│   ├── models/              # Database schemas
│   │   ├── user.js
│   │   ├── product.js
│   │   ├── order.js
│   │   └── review.js
│   ├── routes/              # API endpoints
│   │   ├── usersRoutes.js
│   │   ├── productsRoutes.js
│   │   ├── ordersRoutes.js
│   │   └── reviewsRoutes.js
│   ├── middleware/          # Authentication middleware
│   │   └── checkAuth.js
│   └── package.json
│
└── webdevfinal/             # Frontend application
    ├── auth.js              # Authentication functions
    ├── products.js          # Product fetching
    ├── home/                # Home page
    ├── products/            # Products page
    ├── cart/                # Cart & orders page
    ├── login/               # Login/Register page
    └── about/               # About page
```

### Users API
```
POST /users/register
- Body: { firstName, secondName, email, password, avatarUrl }
- Response: { user data + JWT token }

POST /users/login
- Body: { email, password }
- Response: { user data + JWT token }
```

### Products API
```
GET /products
- Gets all products
- Response: Array of products

GET /products/:id
- Gets single product by ID
- Response: Product object

POST /products (Admin only)
- Body: { title, description, image, price, tags }
- Auth: Bearer token required
- Response: Created product

PUT /products/:id (Admin only)
- Updates product
- Auth: Bearer token required

DELETE /products/:id (Admin only)
- Deletes product
- Auth: Bearer token required
```

### Orders API
```
POST /orders (User auth required)
- Body: { productIds: [array of product IDs] }
- Creates order for logged-in user
- Response: Order object

GET /orders/myorders (User auth required)
- Gets all orders for current user
- Response: Array of user's orders with product details

GET /orders/all (Admin only)
- Gets all orders from all users
- Auth: Bearer token required
```

### Reviews API
```
POST /reviews (User auth required)
- Body: { orderId, productId, rating: 1-5, text }
- Creates review for a product from an order
- Response: Review object

GET /reviews/product/:productId
- Gets all reviews for a product
- Response: Array of reviews with user names
```

## How to Run Locally

### Prerequisites
- Node.js installed
- MongoDB Atlas account (free tier works)
- Git

### Backend Setup

1. **Clone/Navigate to backend**
   ```bash
   cd assignment3
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file** in assignment3 folder
   ```
   DB_CREDENTIALS=username:password
   ```

4. **Start the server**
   ```bash
   node app.js
   ```
   Server should say "Server OK" and "DB ok"

### Frontend Setup

1. **Navigate to webdevfinal folder**
   ```bash
   cd ../webdevfinal
   ```

2. **Open in browser**
   - For local file, just open `home/home.html` in your browser
   - OR use Live Server extension in VS Code (right-click on any HTML file)

3. **Access the app**
   - Home: `file:///path/to/webdevfinal/home/home.html`
   - The app will fetch products from `http://localhost:5500/products`

## 💡 How to Use

1. **Register/Login**
   - Click Login button in navbar
   - Either register new account or login with existing credentials
   - JWT token is saved to localStorage

2. **Shop**
   - Browse products on Home or Products page
   - Click "Add to Cart" button
   - Cart counter updates in navbar

3. **Place Order**
   - Go to Cart page
   - Review items in cart
   - Click "Buy Products" button
   - Order is created and saved to database

4. **Leave Review**
   - View your orders on Cart page
   - Click "Write Review" on any product
   - Select rating (1-5) and write comment
   - Submit and it's saved

5. **Logout**
   - Click your username in navbar
   - You'll be logged out and redirected home

