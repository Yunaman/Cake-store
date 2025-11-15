# 🚀 Quick Setup Guide

## Step-by-Step Installation

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Setup Environment Variables
Copy `.env.example` to `.env` and update the values:
```bash
cp .env.example .env
```

Then edit the `.env` file with your settings:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/cake-store
JWT_SECRET=your_secret_key_here
ADMIN_EMAIL=admin@cakestore.com
ADMIN_PASSWORD=Admin@123
CLIENT_URL=http://localhost:5173
```

### 3. Start MongoDB
Make sure MongoDB is running on your system.

#### Windows:
```bash
net start MongoDB
```

#### Mac/Linux:
```bash
sudo systemctl start mongod
# or
brew services start mongodb-community
```

#### Using MongoDB Atlas (Cloud):
Update `MONGODB_URI` in `.env` with your Atlas connection string.

### 4. Start the Application
```bash
npm run dev
```

This will start both:
- Backend server on http://localhost:5000
- Frontend app on http://localhost:5173

### 5. Access the Application

**Customer Site:**
- URL: http://localhost:5173
- Create an account or use test account

**Admin Dashboard:**
- URL: http://localhost:5173/admin
- Email: admin@cakestore.com
- Password: Admin@123

## 🎯 Quick Commands

```bash
# Install all dependencies
npm run install-all

# Start both frontend and backend
npm run dev

# Start backend only
npm run server

# Start frontend only
npm run client

# Build frontend for production
npm run build
```

## ✅ Verify Installation

1. **Backend API Health Check:**
   Visit: http://localhost:5000/api/health
   Should see: `{"status":"OK","message":"Server is running"}`

2. **Frontend:**
   Visit: http://localhost:5173
   Should see the homepage

3. **Database:**
   Check MongoDB connection in terminal logs
   Should see: `✅ Connected to MongoDB`

## 🔧 Common Issues

### MongoDB Connection Error
- Ensure MongoDB is installed and running
- Check if port 27017 is available
- Verify MONGODB_URI in .env

### Port Already in Use
- Change PORT in .env (backend)
- Change port in client/vite.config.js (frontend)

### Module Not Found
- Delete node_modules folders
- Run `npm run install-all` again

## 📱 Testing the Application

### As Customer:
1. Browse products at http://localhost:5173/products
2. Add items to cart
3. Register an account
4. Complete checkout
5. View orders in profile

### As Admin:
1. Login at http://localhost:5173/login with admin credentials
2. Navigate to http://localhost:5173/admin
3. View dashboard analytics
4. Manage products, orders, and customers

## 🎨 Sample Data

The application will automatically:
- Create an admin user on first run
- You can add sample products via the admin panel

To add sample products:
1. Go to Admin → Products
2. Click "Add Product"
3. Fill in product details
4. Or import from the seed file (if available)

## 📊 Features to Test

- [ ] User registration and login
- [ ] Product browsing and search
- [ ] Add to cart functionality
- [ ] Checkout process
- [ ] Order placement
- [ ] Order tracking
- [ ] Admin dashboard analytics
- [ ] Product management (CRUD)
- [ ] Order status updates
- [ ] Customer management
- [ ] Real-time notifications

## 🚀 Deployment Ready

To prepare for production:
1. Update all environment variables
2. Change JWT_SECRET to a strong random string
3. Update admin credentials
4. Configure production MongoDB
5. Build frontend: `cd client && npm run build`
6. Set NODE_ENV=production
7. Use a process manager like PM2

Happy coding! 🍰
