# 🍰 Welcome to Your Premium Cake Store!

## 📋 Pre-Launch Checklist

Before you start, make sure you have:
- ✅ Node.js installed (v16 or higher)
- ✅ MongoDB installed and running (or MongoDB Atlas account)
- ✅ A code editor (VS Code recommended)
- ✅ A terminal/command prompt

## 🚀 Quick Start (5 Minutes)

### 1️⃣ Install Everything
Open your terminal in this folder and run:
```bash
npm run install-all
```

### 2️⃣ Configure Environment
Copy the example environment file:
```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

Edit `.env` file with your settings (use any text editor).
**Minimum required:** Just update `MONGODB_URI` if not using local MongoDB.

### 3️⃣ Start MongoDB
**Local MongoDB:**
```bash
# Windows
net start MongoDB

# Mac with Homebrew
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**OR use MongoDB Atlas:** Just update MONGODB_URI in .env

### 4️⃣ Launch the Application
```bash
npm run dev
```

Wait for both servers to start, then:
- 🌐 Visit: **http://localhost:5173**
- 🔐 Admin: **http://localhost:5173/admin**

## 👤 Default Login

**Admin Account:**
- Email: `admin@cakestore.com`
- Password: `Admin@123`

**⚠️ Change these in production!**

## 🎯 What You Get

### Customer Features
- Beautiful product catalog
- Shopping cart & checkout
- User authentication
- Order tracking
- Product reviews
- Responsive mobile design

### Admin Dashboard
- **Analytics** - Revenue, orders, customer stats with charts
- **Products** - Add, edit, delete products with images
- **Orders** - Manage orders, update statuses
- **Customers** - View and manage users
- **Settings** - Configure store preferences
- **Real-time** - Live order notifications

## 📁 Project Structure

```
cake-store/
├── client/          → React frontend (Vite + Tailwind)
│   ├── src/
│   │   ├── pages/   → All page components
│   │   ├── components/ → Reusable components
│   │   └── store/   → State management
├── server/          → Node.js backend
│   ├── models/      → MongoDB schemas
│   ├── routes/      → API endpoints
│   └── middleware/  → Auth & validation
└── uploads/         → Product images (auto-created)
```

## 🔧 Common Commands

```bash
# Start everything (development mode)
npm run dev

# Install dependencies
npm run install-all

# Start backend only
npm run server

# Start frontend only  
npm run client

# Build for production
cd client && npm run build
```

## 🎨 Customization

### Change Colors
Edit `client/tailwind.config.js`:
```js
colors: {
  primary: {
    // Change these values
    600: '#ea580c', // Main orange color
    // ...
  }
}
```

### Add Products
1. Login as admin
2. Go to Products section
3. Click "Add Product"
4. Fill details and save

### Configure Settings
Admin → Settings → Update store information

## 📱 Test the Store

1. **Browse Products** → Homepage → Products
2. **Add to Cart** → Click any product → Add to Cart
3. **Register** → Create a customer account
4. **Checkout** → Complete an order
5. **Admin** → Login as admin → View dashboard

## 🐛 Troubleshooting

**"Cannot connect to MongoDB"**
- Check if MongoDB is running
- Verify MONGODB_URI in .env
- Try: `mongodb://127.0.0.1:27017/cake-store`

**"Port 5000 already in use"**
- Change PORT in .env to 5001
- Restart: `npm run dev`

**"Module not found"**
- Delete `node_modules` folders
- Run: `npm run install-all`

**Frontend won't load**
- Check if backend is running (http://localhost:5000/api/health)
- Clear browser cache
- Check console for errors

## 🌟 Key Features

✅ Real-time order tracking with Socket.io
✅ Advanced analytics dashboard
✅ Secure JWT authentication
✅ Beautiful Tailwind CSS design
✅ Responsive mobile-first layout
✅ Complete CRUD operations
✅ Image upload support
✅ Order status management
✅ Customer management
✅ Product reviews & ratings
✅ Toast notifications
✅ Form validation
✅ Protected routes
✅ Role-based access control

## 📚 Documentation

- **README.md** - Full project documentation
- **SETUP_GUIDE.md** - Detailed setup instructions
- **API Docs** - Check server/routes/*.js files

## 🚀 Next Steps

1. ✅ Complete the setup above
2. 📝 Add your products via admin panel
3. 🎨 Customize colors and branding
4. 🔐 Change default admin password
5. 📧 Configure email settings (optional)
6. 💳 Setup payment gateway (optional)
7. 🌐 Deploy to production

## 💡 Pro Tips

- Use MongoDB Atlas for hassle-free database
- Install MongoDB Compass for database GUI
- Use VS Code REST Client for API testing
- Enable React DevTools for debugging
- Check browser console for errors
- Test on mobile devices

## 🎓 Tech Stack

**Frontend:** React + Vite + Tailwind CSS
**Backend:** Node.js + Express + MongoDB
**Real-time:** Socket.io
**Auth:** JWT + Bcrypt
**Charts:** Recharts
**Icons:** Lucide React

## 🤝 Need Help?

1. Check the troubleshooting section
2. Review error messages in terminal
3. Check browser console (F12)
4. Verify all dependencies are installed
5. Ensure MongoDB is running
6. Check .env configuration

## 🎉 You're Ready!

Your premium cake store is now set up. Start the app with:
```bash
npm run dev
```

Then visit http://localhost:5173 to see it live!

Happy selling! 🍰✨

---

**Built with ❤️ using modern web technologies**
