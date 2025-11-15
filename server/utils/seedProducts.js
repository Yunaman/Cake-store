const Product = require('../models/Product');

const sampleProducts = [
  {
    name: 'Sweetheart Delight',
    description: 'A delicious vanilla cake with fresh cream and beautiful fruit toppings. Perfect for any celebration.',
    price: 45.99,
    originalPrice: 55.99,
    category: 'Birthday',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500',
    flavor: 'Vanilla',
    ingredients: ['Flour', 'Sugar', 'Eggs', 'Butter', 'Vanilla Extract', 'Fresh Fruits'],
    stock: 15,
    isFeatured: true,
    weight: '1kg',
    preparationTime: '3-4 hours'
  },
  {
    name: 'Blackforest Dream',
    description: 'Rich chocolate cake layered with whipped cream and cherries. A classic favorite.',
    price: 52.99,
    originalPrice: 62.99,
    category: 'Special',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500',
    flavor: 'Chocolate',
    ingredients: ['Chocolate', 'Flour', 'Eggs', 'Cream', 'Cherries', 'Sugar'],
    stock: 12,
    isFeatured: true,
    weight: '1.5kg',
    preparationTime: '4-5 hours'
  },
  {
    name: 'Chocolate Paradise',
    description: 'Decadent chocolate layers with smooth chocolate ganache. Pure indulgence.',
    price: 48.99,
    category: 'Birthday',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e5b80c67?w=500',
    flavor: 'Chocolate',
    ingredients: ['Dark Chocolate', 'Flour', 'Eggs', 'Butter', 'Cocoa Powder'],
    stock: 20,
    isFeatured: true,
    weight: '1kg',
    preparationTime: '3 hours'
  },
  {
    name: 'Strawberry Bliss',
    description: 'Light and fluffy strawberry cake with fresh strawberries and cream cheese frosting.',
    price: 46.99,
    category: 'Birthday',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500',
    flavor: 'Strawberry',
    ingredients: ['Fresh Strawberries', 'Flour', 'Cream Cheese', 'Sugar', 'Eggs'],
    stock: 18,
    isFeatured: false,
    weight: '1kg',
    preparationTime: '2-3 hours'
  },
  {
    name: 'Red Velvet Romance',
    description: 'Classic red velvet cake with cream cheese frosting. Perfect for special occasions.',
    price: 54.99,
    category: 'Wedding',
    image: 'https://images.unsplash.com/photo-1586985289906-406988974504?w=500',
    flavor: 'Red Velvet',
    ingredients: ['Flour', 'Cocoa', 'Buttermilk', 'Cream Cheese', 'Red Food Color'],
    stock: 10,
    isFeatured: true,
    weight: '2kg',
    preparationTime: '4 hours'
  },
  {
    name: 'Lemon Sunshine',
    description: 'Refreshing lemon cake with tangy lemon curd and buttercream frosting.',
    price: 42.99,
    category: 'Birthday',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=500',
    flavor: 'Lemon',
    ingredients: ['Lemon', 'Flour', 'Eggs', 'Butter', 'Sugar'],
    stock: 16,
    isFeatured: false,
    weight: '1kg',
    preparationTime: '2 hours'
  },
  {
    name: 'Caramel Heaven',
    description: 'Rich caramel cake with salted caramel drizzle and buttercream.',
    price: 49.99,
    category: 'Special',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500',
    flavor: 'Caramel',
    ingredients: ['Caramel', 'Flour', 'Butter', 'Sea Salt', 'Cream'],
    stock: 14,
    isFeatured: false,
    weight: '1.5kg',
    preparationTime: '3-4 hours'
  },
  {
    name: 'Rainbow Celebration',
    description: 'Colorful layers of rainbow cake with vanilla frosting. Perfect for kids.',
    price: 55.99,
    category: 'Birthday',
    image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=500',
    flavor: 'Vanilla',
    ingredients: ['Flour', 'Food Colors', 'Vanilla', 'Eggs', 'Butter'],
    stock: 11,
    isFeatured: true,
    weight: '2kg',
    preparationTime: '4-5 hours'
  },
  {
    name: 'Tiramisu Elegance',
    description: 'Italian classic with coffee-soaked ladyfingers and mascarpone cream.',
    price: 58.99,
    category: 'Special',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500',
    flavor: 'Coffee',
    ingredients: ['Ladyfingers', 'Mascarpone', 'Coffee', 'Cocoa', 'Eggs'],
    stock: 8,
    isFeatured: true,
    weight: '1.5kg',
    preparationTime: '5 hours'
  },
  {
    name: 'Oreo Overload',
    description: 'Cookies and cream cake loaded with Oreo cookies and cream cheese frosting.',
    price: 51.99,
    category: 'Birthday',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500',
    flavor: 'Cookies & Cream',
    ingredients: ['Oreo Cookies', 'Flour', 'Cream Cheese', 'Butter', 'Sugar'],
    stock: 13,
    isFeatured: false,
    weight: '1kg',
    preparationTime: '3 hours'
  }
];

const seedProducts = async () => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    console.log('✅ Sample products seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding products:', error);
  }
};

module.exports = seedProducts;
