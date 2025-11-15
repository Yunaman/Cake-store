# 🍃 MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Easiest) ⭐ RECOMMENDED

### Why Use Atlas?
- ✅ No installation needed
- ✅ Free forever tier
- ✅ Works from anywhere
- ✅ Automatic backups
- ✅ 5 minutes setup

### Steps:

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up (free)

2. **Create Cluster**
   - Click "Build a Database"
   - Choose "FREE" (M0 Sandbox)
   - Select a region close to you
   - Click "Create Cluster"

3. **Create Database User**
   - Click "Database Access"
   - Add new user
   - Username: `cakestore`
   - Password: (create a strong password)
   - User Privileges: Read and write to any database
   - Click "Add User"

4. **Whitelist Your IP**
   - Click "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String**
   - Go back to "Database"
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://cakestore:<password>@cluster0.xxxxx.mongodb.net/`

6. **Update .env File**
   ```env
   MONGODB_URI=mongodb+srv://cakestore:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/cake-store?retryWrites=true&w=majority
   ```
   Replace:
   - `YOUR_PASSWORD` with your actual password
   - `cluster0.xxxxx` with your actual cluster name
   - Add `cake-store` as the database name

7. **Restart Your App**
   - Stop the app (Ctrl+C)
   - Run `npm run dev` again
   - Should see: "✅ Connected to MongoDB"

---

## Option 2: Local MongoDB (Windows)

### Download and Install

1. **Download MongoDB**
   - Go to https://www.mongodb.com/try/download/community
   - Select Windows
   - Download the MSI installer
   - Run the installer

2. **Installation Steps**
   - Choose "Complete" installation
   - Install MongoDB as a Service (check the box)
   - Install MongoDB Compass (check the box)
   - Click Install

3. **Verify Installation**
   ```bash
   # Check if MongoDB is running
   net start MongoDB
   ```

4. **Your .env is Already Configured**
   ```env
   MONGODB_URI=mongodb://localhost:27017/cake-store
   ```

5. **Start Your App**
   ```bash
   npm run dev
   ```

---

## Option 3: Docker (Advanced)

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

---

## 🔍 How to Check if MongoDB is Connected

When you run `npm run dev`, look for these messages:

✅ **Success:**
```
✅ Connected to MongoDB
```

❌ **Error:**
```
❌ MongoDB connection error
```

### Troubleshooting Connection Errors

**Error: "connect ECONNREFUSED"**
- MongoDB is not running
- Solution: Start MongoDB service

**Error: "Authentication failed"**
- Wrong username/password in connection string
- Solution: Check your Atlas credentials

**Error: "Could not connect to any servers"**
- Network issue or wrong connection string
- Solution: Check your connection string format

**Error: "IP not whitelisted"**
- Your IP is not allowed (Atlas only)
- Solution: Add IP to whitelist in Atlas

---

## 🎯 Quick Test

After connecting, run:
```bash
npm run seed
```

If you see:
```
📦 Connected to MongoDB
🗑️  Cleared existing products
✅ Added 15 products successfully!
🎉 Database seeded successfully!
```

Your MongoDB is working perfectly! 🎉

---

## 📱 MongoDB Compass (GUI)

MongoDB Compass is installed automatically with MongoDB.

**Connect to Local MongoDB:**
- Open MongoDB Compass
- Connection String: `mongodb://localhost:27017`
- Click "Connect"
- You'll see your `cake-store` database

**Connect to Atlas:**
- Use the same connection string from Atlas
- You can browse your data visually

---

## 🆘 Still Having Issues?

### Quick Fixes:

1. **Use MongoDB Atlas** (easiest solution)
2. **Check Windows Services:**
   ```bash
   services.msc
   ```
   Find "MongoDB" and make sure it's running

3. **Restart Everything:**
   ```bash
   # Close all terminals
   # Restart MongoDB service
   net stop MongoDB
   net start MongoDB
   # Restart your app
   npm run dev
   ```

---

## ✅ Final Checklist

- [ ] MongoDB is installed OR Atlas account created
- [ ] `.env` file has correct MONGODB_URI
- [ ] App shows "✅ Connected to MongoDB"
- [ ] Can run `npm run seed` successfully
- [ ] Products appear on website

Once all checked, you're ready to go! 🚀
