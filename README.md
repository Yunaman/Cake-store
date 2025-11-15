# 🍰 Premium Cake Store - Full Stack Ecommerce Platform

A modern, feature-rich ecommerce platform for a cake store with real-time order tracking, comprehensive admin dashboard, and beautiful UI. Built with the MERN stack (MongoDB, Express, React, Node.js).

## ✨ Features

### Customer Features
- 🏠 **Modern Homepage** - Beautiful landing page with featured products
- 🛍️ **Product Catalog** - Browse cakes by category with advanced filtering
- 🔍 **Product Details** - Detailed product pages with reviews and ratings
- 🛒 **Shopping Cart** - Intuitive cart management with quantity controls
- 💳 **Checkout Process** - Streamlined checkout with multiple payment options
- 👤 **User Authentication** - Secure registration and login system
- 📦 **Order Tracking** - Real-time order status updates
- 📱 **Responsive Design** - Optimized for all devices

### Admin Features
- 📊 **Analytics Dashboard** - Comprehensive business insights with charts
  - Revenue tracking
  - Order analytics
  - Customer statistics
  - Category performance
  - Top selling products
- 📦 **Product Management** - Full CRUD operations for products
- 🛍️ **Order Management** - Track and update order statuses
- 👥 **Customer Management** - View and manage customer accounts
- ⚙️ **Settings** - Configure store settings and preferences
- 🔔 **Real-time Notifications** - Live order updates via Socket.io

### Technical Features
- 🔐 **JWT Authentication** - Secure token-based authentication
- 🌐 **RESTful API** - Well-structured backend API
- 📡 **Real-time Updates** - Socket.io for live notifications
- 🎨 **Modern UI** - Built with Tailwind CSS and React
- 📈 **Data Visualization** - Interactive charts with Recharts
- 💾 **MongoDB Database** - Flexible NoSQL database
- 🔒 **Security** - Bcrypt password hashing, Helmet.js, CORS

## 🚀 Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Zustand** - State management
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications
- **Framer Motion** - Animations

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Socket.io** - Real-time communication
- **Multer** - File uploads
- **Express Validator** - Input validation
- **Helmet** - Security headers
- **Morgan** - Logging

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Step 1: Clone or Extract the Project
```bash
cd "cake store"
```

### Step 2: Install Dependencies

#### Install Root Dependencies
```bash
npm run install-all
```

Or manually:
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### Step 3: Environment Setup

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/cake-store

# JWT Secret (Change this!)
JWT_SECRET=your_super_secret_jwt_key_change_in_production

# Stripe (Optional - for payment integration)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_password

# Admin Credentials
ADMIN_EMAIL=admin@cakestore.com
ADMIN_PASSWORD=Admin@123

# Client URL
CLIENT_URL=http://localhost:5173
```

### Step 4: Start MongoDB

Make sure MongoDB is running:
```bash
# If using local MongoDB
mongod
```

Or use MongoDB Atlas (cloud) by updating the MONGODB_URI in .env

### Step 5: Seed Sample Data (Optional)

To add sample products, you can run the seed script or add products via the admin panel after starting the server.

### Step 6: Start the Application

#### Development Mode (Recommended)
Run both frontend and backend concurrently:
```bash
npm run dev
```

#### Or run separately:

**Backend (Terminal 1):**
```bash
npm run server
```

**Frontend (Terminal 2):**
```bash
npm run client
```

#### Production Mode
```bash
# Build frontend
cd client
npm run build
cd ..

# Start backend
npm start
```

## 🌐 Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Admin Panel:** http://localhost:5173/admin

## 👤 Default Admin Credentials

```
Email: admin@cakestore.com
Password: Admin@123
```

**⚠️ Important:** Change these credentials in production!

## 📁 Project Structure

```
cake-store/
├── client/                 # Frontend React application
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   │   ├── admin/    # Admin dashboard pages
│   │   │   └── ...       # Customer pages
│   │   ├── store/        # Zustand state management
│   │   ├── utils/        # Utility functions
│   │   ├── App.jsx       # Main app component
│   │   └── main.jsx      # Entry point
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/                # Backend Node.js application
│   ├── models/           # Mongoose models
│   ├── routes/           # Express routes
│   ├── middleware/       # Custom middleware
│   ├── utils/            # Utility functions
│   └── server.js         # Entry point
├── uploads/              # Uploaded files
├── .env.example          # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `POST /api/products/:id/reviews` - Add product review

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `PUT /api/orders/:id/pay` - Update payment status
- `DELETE /api/orders/:id` - Cancel order

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user (Admin)
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/:id/toggle-status` - Toggle user status (Admin)

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard analytics (Admin)
- `GET /api/analytics/sales` - Get sales data (Admin)
- `GET /api/analytics/customers` - Get customer analytics (Admin)

## 🎨 UI Screenshots

The application features:
- Premium hero section with gradient backgrounds
- Animated product cards with hover effects
- Responsive navigation with mobile menu
- Interactive charts and analytics
- Modern form designs
- Real-time order tracking interface
- Comprehensive admin dashboard

## 🔒 Security Features

- JWT-based authentication
- Bcrypt password hashing
- HTTP security headers (Helmet)
- CORS configuration
- Input validation
- Protected routes
- Role-based access control

## 🌟 Key Highlights

1. **Real-time Features** - Socket.io integration for live order updates
2. **Advanced Analytics** - Comprehensive dashboard with visual insights
3. **Responsive Design** - Mobile-first approach
4. **Modern Stack** - Latest versions of React, Node.js, and MongoDB
5. **Professional UI** - Tailwind CSS with custom animations
6. **Complete CRUD** - Full create, read, update, delete operations
7. **State Management** - Zustand for efficient state handling
8. **Form Handling** - React Hook Form integration
9. **Toast Notifications** - User-friendly feedback system
10. **RESTful API** - Well-structured backend architecture

## 📝 Future Enhancements

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Email notifications for orders
- [ ] SMS notifications
- [ ] Advanced search with filters
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Discount codes and coupons
- [ ] Multi-language support
- [ ] Social media integration
- [ ] PWA (Progressive Web App) support
- [ ] Image optimization
- [ ] Advanced analytics reports
- [ ] Inventory management alerts
- [ ] Customer loyalty program

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity for Atlas

### Port Already in Use
```bash
# Change ports in .env and vite.config.js
PORT=5001  # For backend
# For frontend, update vite.config.js
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules client/node_modules
npm run install-all
```

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Developer

Built with ❤️ using modern web technologies.

---

**Note:** This is a fully functional ecommerce platform ready for deployment. Make sure to:
1. Change all default passwords
2. Update JWT_SECRET
3. Configure proper email settings
4. Set up payment gateway
5. Use environment variables for sensitive data
6. Enable HTTPS in production
7. Set up proper MongoDB backups
