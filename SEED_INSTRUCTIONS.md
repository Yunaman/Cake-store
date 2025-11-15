# 🌱 Database Seeding Instructions

## Quick Start - Add Sample Products

Your database is empty right now. Let's add beautiful cake products with real images!

### Step 1: Make Sure MongoDB is Running

Check if MongoDB is running:
```bash
# The app should already be running from npm run dev
# MongoDB connection will show in the terminal
```

### Step 2: Seed the Database

Open a **NEW terminal window** (keep the app running) and run:

```bash
npm run seed
```

This will:
- ✅ Add 15 premium cake products
- ✅ Use real cake images from Unsplash
- ✅ Include detailed descriptions
- ✅ Set realistic prices
- ✅ Add various categories (Birthday, Wedding, Anniversary, Special, Cupcakes)

### Step 3: Check Your Store

Visit http://localhost:5173 and you'll see:
- Beautiful cakes on the homepage
- Products in the catalog
- Featured cakes highlighted
- All products ready to order!

## 📦 What Gets Added

**15 Premium Products:**
1. Classic Chocolate Birthday Cake - $45.99
2. Elegant Wedding Cake - $299.99
3. Red Velvet Anniversary Cake - $65.99
4. Strawberry Dream Cake - $52.99
5. Lemon Blueberry Delight - $48.99
6. Chocolate Truffle Luxury - $72.99
7. Vanilla Bean Cupcakes - $32.99
8. Rainbow Birthday Cake - $58.99
9. Tiramisu Cake - $68.99
10. Caramel Pecan Dream - $62.99
11. Funfetti Party Cake - $42.99
12. Black Forest Cake - $59.99
13. Matcha Green Tea Cake - $55.99
14. Coconut Paradise Cake - $49.99
15. Oreo Cookies & Cream - $51.99

**Each product includes:**
- High-quality images
- Detailed descriptions
- Ingredient lists
- Category tags
- Stock levels
- Pricing (some with discounts)
- Rating system ready

## 🔄 Re-seed Anytime

If you want to reset the products:
1. Run `npm run seed` again
2. It will clear old products and add fresh ones

## ✅ Verify It Worked

After seeding:
1. Visit http://localhost:5173
2. You should see cakes on the homepage
3. Go to Products page - all 15 products should appear
4. Click any product - see full details
5. Login as admin - see products in dashboard

## 🎨 Customize Products

To add your own products:
1. Login as admin (admin@cakestore.com / Admin@123)
2. Go to Admin → Products
3. Click "Add Product"
4. Fill in details and save!

## 📝 Notes

- Images are hosted on Unsplash (free, high-quality)
- All products are set to "Available"
- Featured products will show on homepage
- Stock levels are realistic (5-30 units)
- Prices range from $32.99 to $299.99

Happy selling! 🍰
