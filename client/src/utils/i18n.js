// Language translations for English and Arabic
export const translations = {
  en: {
    // Navbar
    home: 'Home',
    products: 'Products',
    about: 'About',
    contact: 'Contact',
    cart: 'Cart',
    login: 'Login',
    register: 'Register',
    profile: 'Profile',
    orders: 'Orders',
    logout: 'Logout',
    admin: 'Admin Dashboard',
    
    // Home Page
    heroTitle: 'Delicious Cakes for Every Occasion',
    heroSubtitle: 'Handcrafted with love, delivered with care',
    shopNow: 'Shop Now',
    learnMore: 'Learn More',
    featuredProducts: 'Featured Cakes',
    viewAll: 'View All Products',
    
    // Products
    allProducts: 'All Products',
    search: 'Search products...',
    filter: 'Filter',
    sortBy: 'Sort By',
    priceRange: 'Price Range',
    category: 'Category',
    addToCart: 'Add to Cart',
    outOfStock: 'Out of Stock',
    
    // Product Detail
    description: 'Description',
    ingredients: 'Ingredients',
    reviews: 'Reviews',
    writeReview: 'Write a Review',
    quantity: 'Quantity',
    
    // Cart
    shoppingCart: 'Shopping Cart',
    cartEmpty: 'Your cart is empty',
    continueShopping: 'Continue Shopping',
    subtotal: 'Subtotal',
    tax: 'Tax',
    shipping: 'Shipping',
    total: 'Total',
    checkout: 'Proceed to Checkout',
    
    // Checkout
    shippingAddress: 'Shipping Address',
    deliveryDetails: 'Delivery Details',
    paymentMethod: 'Payment Method',
    placeOrder: 'Place Order',
    
    // Orders
    myOrders: 'My Orders',
    orderNumber: 'Order Number',
    date: 'Date',
    status: 'Status',
    viewDetails: 'View Details',
    
    // Footer
    quickLinks: 'Quick Links',
    customerService: 'Customer Service',
    followUs: 'Follow Us',
    copyright: 'All rights reserved',
    
    // Common
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    confirm: 'Confirm',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
  },
  
  ar: {
    // Navbar
    home: 'الرئيسية',
    products: 'المنتجات',
    about: 'من نحن',
    contact: 'اتصل بنا',
    cart: 'السلة',
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    profile: 'الملف الشخصي',
    orders: 'الطلبات',
    logout: 'تسجيل الخروج',
    admin: 'لوحة الإدارة',
    
    // Home Page
    heroTitle: 'كعكات لذيذة لكل مناسبة',
    heroSubtitle: 'مصنوعة بحب، تُسلم بعناية',
    shopNow: 'تسوق الآن',
    learnMore: 'اعرف المزيد',
    featuredProducts: 'الكعكات المميزة',
    viewAll: 'عرض جميع المنتجات',
    
    // Products
    allProducts: 'جميع المنتجات',
    search: 'البحث عن المنتجات...',
    filter: 'تصفية',
    sortBy: 'ترتيب حسب',
    priceRange: 'نطاق السعر',
    category: 'الفئة',
    addToCart: 'أضف إلى السلة',
    outOfStock: 'نفذت الكمية',
    
    // Product Detail
    description: 'الوصف',
    ingredients: 'المكونات',
    reviews: 'التقييمات',
    writeReview: 'اكتب تقييماً',
    quantity: 'الكمية',
    
    // Cart
    shoppingCart: 'سلة التسوق',
    cartEmpty: 'سلة التسوق فارغة',
    continueShopping: 'متابعة التسوق',
    subtotal: 'المجموع الفرعي',
    tax: 'الضريبة',
    shipping: 'الشحن',
    total: 'المجموع',
    checkout: 'إتمام الطلب',
    
    // Checkout
    shippingAddress: 'عنوان الشحن',
    deliveryDetails: 'تفاصيل التوصيل',
    paymentMethod: 'طريقة الدفع',
    placeOrder: 'تأكيد الطلب',
    
    // Orders
    myOrders: 'طلباتي',
    orderNumber: 'رقم الطلب',
    date: 'التاريخ',
    status: 'الحالة',
    viewDetails: 'عرض التفاصيل',
    
    // Footer
    quickLinks: 'روابط سريعة',
    customerService: 'خدمة العملاء',
    followUs: 'تابعنا',
    copyright: 'جميع الحقوق محفوظة',
    
    // Common
    save: 'حفظ',
    cancel: 'إلغاء',
    edit: 'تعديل',
    delete: 'حذف',
    confirm: 'تأكيد',
    loading: 'جاري التحميل...',
    error: 'خطأ',
    success: 'نجح',
  }
};

export const formatCurrency = (amount, lang = 'en') => {
  if (lang === 'ar') {
    return `${amount.toFixed(2)} ر.س`;
  }
  return `SR ${amount.toFixed(2)}`;
};
