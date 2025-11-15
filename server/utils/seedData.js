const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');
require('dotenv').config();

// Real cake images from free sources
const products = [
  {
    name: 'Classic Chocolate Birthday Cake',
    description: 'Rich chocolate layers with smooth chocolate ganache frosting. Perfect for any birthday celebration. Made with premium cocoa and fresh ingredients.',
    price: 45.99,
    originalPrice: 55.99,
    category: 'Birthday',
    flavor: 'Chocolate',
    weight: '2kg',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
    images: [
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
      'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800',
      'https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=800'
    ],
    ingredients: ['Flour', 'Cocoa Powder', 'Sugar', 'Eggs', 'Butter', 'Vanilla Extract', 'Milk'],
    isAvailable: true,
    isFeatured: true,
    rating: 4.8,
    numReviews: 0
  },
  {
    name: 'Elegant Wedding Cake',
    description: 'Three-tier white wedding cake with delicate floral decorations. Vanilla sponge with champagne buttercream. Customizable colors and designs available.',
    price: 299.99,
    originalPrice: 349.99,
    category: 'Wedding',
    flavor: 'Vanilla',
    weight: '5kg',
    stock: 5,
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800',
    images: [
      'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800',
      'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800'
    ],
    ingredients: ['Flour', 'Sugar', 'Eggs', 'Butter', 'Vanilla', 'Almond Extract', 'Champagne'],
    isAvailable: true,
    isFeatured: true,
    rating: 5.0,
    numReviews: 0
  },
  {
    name: 'Red Velvet Anniversary Cake',
    description: 'Luxurious red velvet cake with cream cheese frosting. Decorated with edible roses and gold accents. Perfect for anniversaries and romantic occasions.',
    price: 65.99,
    originalPrice: 79.99,
    category: 'Anniversary',
    flavor: 'Red Velvet',
    weight: '2kg',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800',
    images: [
      'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=800',
      'https://images.unsplash.com/photo-1588195538326-c5b1e5b8f96f?w=800'
    ],
    ingredients: ['Flour', 'Cocoa', 'Buttermilk', 'Red Food Coloring', 'Cream Cheese', 'Butter'],
    isAvailable: true,
    isFeatured: true,
    rating: 4.9,
    numReviews: 0
  },
  {
    name: 'Strawberry Dream Cake',
    description: 'Light vanilla sponge layered with fresh strawberries and whipped cream. Topped with fresh strawberries and white chocolate shavings.',
    price: 52.99,
    category: 'Birthday',
    flavor: 'Strawberry',
    weight: '1.5kg',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800',
    images: [
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800',
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800'
    ],
    ingredients: ['Flour', 'Sugar', 'Eggs', 'Fresh Strawberries', 'Whipped Cream', 'White Chocolate'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.7,
    numReviews: 0
  },
  {
    name: 'Lemon Blueberry Delight',
    description: 'Tangy lemon cake with blueberry compote filling and lemon cream cheese frosting. Refreshing and perfect for summer celebrations.',
    price: 48.99,
    category: 'Birthday',
    flavor: 'Lemon',
    weight: '1.5kg',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=800',
    images: [
      'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=800'
    ],
    ingredients: ['Flour', 'Sugar', 'Lemon Zest', 'Blueberries', 'Cream Cheese', 'Butter'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.6,
    numReviews: 0
  },
  {
    name: 'Chocolate Truffle Luxury',
    description: 'Decadent chocolate cake with rich truffle filling. Covered in dark chocolate ganache and decorated with chocolate truffles. Pure indulgence!',
    price: 72.99,
    originalPrice: 89.99,
    category: 'Special',
    flavor: 'Chocolate',
    weight: '2kg',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800',
    images: [
      'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800',
      'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=800'
    ],
    ingredients: ['Belgian Chocolate', 'Cocoa Powder', 'Heavy Cream', 'Butter', 'Sugar', 'Eggs'],
    isAvailable: true,
    isFeatured: true,
    rating: 5.0,
    numReviews: 0
  },
  {
    name: 'Vanilla Bean Cupcakes (Dozen)',
    description: 'Set of 12 classic vanilla cupcakes with Madagascar vanilla bean buttercream. Perfect for parties and celebrations. Can be customized with different toppings.',
    price: 32.99,
    category: 'Cupcakes',
    flavor: 'Vanilla',
    weight: '1kg',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1587668220983-2b8d8e0c5c8d?w=800',
    images: [
      'https://images.unsplash.com/photo-1587668220983-2b8d8e0c5c8d?w=800',
      'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800'
    ],
    ingredients: ['Flour', 'Sugar', 'Eggs', 'Butter', 'Madagascar Vanilla Bean', 'Milk'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.8,
    numReviews: 0
  },
  {
    name: 'Rainbow Birthday Cake',
    description: 'Colorful six-layer rainbow cake with vanilla buttercream. Each layer is a different vibrant color. Perfect for kids birthday parties!',
    price: 58.99,
    category: 'Birthday',
    flavor: 'Vanilla',
    weight: '2.5kg',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1588195538401-ccfcb2d9c0a8?w=800',
    images: [
      'https://images.unsplash.com/photo-1588195538401-ccfcb2d9c0a8?w=800'
    ],
    ingredients: ['Flour', 'Sugar', 'Eggs', 'Butter', 'Food Coloring', 'Vanilla Extract'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.9,
    numReviews: 0
  },
  {
    name: 'Tiramisu Cake',
    description: 'Italian-inspired coffee-flavored cake with mascarpone cream and cocoa dusting. Layers of espresso-soaked sponge create an authentic tiramisu experience.',
    price: 68.99,
    category: 'Special',
    flavor: 'Coffee',
    weight: '2kg',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=800',
    images: [
      'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=800'
    ],
    ingredients: ['Ladyfinger Biscuits', 'Mascarpone', 'Espresso', 'Cocoa Powder', 'Eggs', 'Sugar'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.7,
    numReviews: 0
  },
  {
    name: 'Caramel Pecan Dream',
    description: 'Moist butter cake with caramel sauce and toasted pecans. Topped with salted caramel buttercream and crunchy pecan praline.',
    price: 62.99,
    category: 'Special',
    flavor: 'Caramel',
    weight: '2kg',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1562440499-64c9a4d896f8?w=800',
    images: [
      'https://images.unsplash.com/photo-1562440499-64c9a4d896f8?w=800'
    ],
    ingredients: ['Flour', 'Butter', 'Brown Sugar', 'Pecans', 'Caramel', 'Heavy Cream', 'Sea Salt'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.8,
    numReviews: 0
  },
  {
    name: 'Funfetti Party Cake',
    description: 'Festive vanilla cake loaded with colorful sprinkles throughout. Covered in vanilla buttercream and more sprinkles. Pure party in every bite!',
    price: 42.99,
    category: 'Birthday',
    flavor: 'Vanilla',
    weight: '2kg',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800',
    images: [
      'https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800'
    ],
    ingredients: ['Flour', 'Sugar', 'Eggs', 'Butter', 'Vanilla', 'Rainbow Sprinkles'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.5,
    numReviews: 0
  },
  {
    name: 'Black Forest Cake',
    description: 'Traditional German chocolate cake with cherry filling, whipped cream, and chocolate shavings. Soaked in kirsch syrup for authentic flavor.',
    price: 59.99,
    category: 'Special',
    flavor: 'Chocolate',
    weight: '2kg',
    stock: 14,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800',
    images: [
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800'
    ],
    ingredients: ['Chocolate', 'Cherries', 'Whipped Cream', 'Kirsch', 'Flour', 'Sugar', 'Eggs'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.9,
    numReviews: 0
  },
  {
    name: 'Matcha Green Tea Cake',
    description: 'Japanese-inspired matcha cake with white chocolate cream. Light, fluffy texture with authentic matcha flavor. Decorated with matcha powder art.',
    price: 55.99,
    category: 'Special',
    flavor: 'Matcha',
    weight: '1.5kg',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800',
    images: [
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800'
    ],
    ingredients: ['Matcha Powder', 'Flour', 'Sugar', 'Eggs', 'White Chocolate', 'Cream'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.6,
    numReviews: 0
  },
  {
    name: 'Coconut Paradise Cake',
    description: 'Tropical coconut cake with coconut cream filling and coconut buttercream. Covered in toasted coconut flakes. A taste of paradise!',
    price: 49.99,
    category: 'Birthday',
    flavor: 'Coconut',
    weight: '2kg',
    stock: 16,
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=800',
    images: [
      'https://images.unsplash.com/photo-1519869325930-281384150729?w=800'
    ],
    ingredients: ['Flour', 'Coconut Milk', 'Shredded Coconut', 'Sugar', 'Eggs', 'Butter'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.7,
    numReviews: 0
  },
  {
    name: 'Oreo Cookies & Cream',
    description: 'Chocolate cake with Oreo cookie pieces throughout. Cookies and cream frosting and crushed Oreo topping. Cookie lovers dream!',
    price: 51.99,
    category: 'Birthday',
    flavor: 'Cookies & Cream',
    weight: '2kg',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=800',
    images: [
      'https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=800'
    ],
    ingredients: ['Chocolate Cake', 'Oreo Cookies', 'Cream Cheese', 'Butter', 'Vanilla'],
    isAvailable: true,
    isFeatured: false,
    rating: 4.8,
    numReviews: 0
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('📦 Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log(`✅ Added ${products.length} products successfully!`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('👉 Visit http://localhost:5173 to see your products');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
