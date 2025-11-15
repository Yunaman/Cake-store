import { motion } from 'framer-motion';
import { Award, Heart, Clock, Users, ChefHat, Truck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
  const features = [
    {
      icon: ChefHat,
      title: 'Expert Bakers',
      description: 'Our talented team of professional bakers brings years of experience',
      titleAr: 'خبازون محترفون',
      descriptionAr: 'فريقنا الموهوب من الخبازين المحترفين يجلب سنوات من الخبرة'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every cake is handcrafted with premium ingredients and passion',
      titleAr: 'صنع بحب',
      descriptionAr: 'كل كعكة مصنوعة يدوياً بمكونات فاخرة وشغف'
    },
    {
      icon: Clock,
      title: 'Fresh Daily',
      description: 'We bake fresh every day to ensure the highest quality',
      titleAr: 'طازج يومياً',
      descriptionAr: 'نخبز طازجة كل يوم لضمان أعلى جودة'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick and safe delivery to your doorstep across Saudi Arabia',
      titleAr: 'توصيل سريع',
      descriptionAr: 'توصيل سريع وآمن إلى عتبة داركم في جميع أنحاء المملكة'
    },
    {
      icon: Award,
      title: 'Quality Guaranteed',
      description: '100% satisfaction guarantee on all our products',
      titleAr: 'جودة مضمونة',
      descriptionAr: 'ضمان رضا 100٪ على جميع منتجاتنا'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your happiness is our priority. We listen to your needs',
      titleAr: 'العميل أولاً',
      descriptionAr: 'سعادتك هي أولويتنا. نحن نستمع لاحتياجاتك'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'Happy Customers', labelAr: 'عميل سعيد' },
    { number: '50+', label: 'Cake Varieties', labelAr: 'نوع كعك' },
    { number: '15+', label: 'Expert Bakers', labelAr: 'خباز محترف' },
    { number: '5★', label: 'Average Rating', labelAr: 'متوسط التقييم' }
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-pink-500 text-white py-24"
      >
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1 
              {...fadeInUp}
              className="text-5xl md:text-6xl font-display font-bold mb-6"
            >
              About Our Story
            </motion.h1>
            <motion.p 
              {...fadeInUp}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl opacity-90 leading-relaxed"
            >
              Bringing sweetness to Saudi Arabia since 2015. We're not just baking cakes, 
              we're creating memories that last a lifetime.
            </motion.p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </motion.div>

      {/* Our Story */}
      <div className="section-container py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
              Our Journey
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Founded in the heart of Riyadh, our bakery started with a simple dream - 
                to bring joy to every celebration through the art of cake making. What began 
                as a small family business has grown into one of Saudi Arabia's most beloved 
                cake destinations.
              </p>
              <p>
                We believe that every cake tells a story. Whether it's a birthday, wedding, 
                anniversary, or just because, our cakes are crafted to make your moments 
                extra special. Using only the finest ingredients and traditional baking 
                techniques combined with modern creativity, we create masterpieces that 
                taste as amazing as they look.
              </p>
              <p>
                Today, we're proud to serve customers across Saudi Arabia, with a team of 
                passionate bakers, decorators, and delivery staff who share our commitment 
                to excellence.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500" 
              alt="Bakery" 
              className="rounded-xl shadow-lg"
            />
            <img 
              src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500" 
              alt="Cake Making" 
              className="rounded-xl shadow-lg mt-8"
            />
            <img 
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" 
              alt="Decoration" 
              className="rounded-xl shadow-lg"
            />
            <img 
              src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=500" 
              alt="Final Product" 
              className="rounded-xl shadow-lg mt-8"
            />
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-pink-500 py-16">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center text-white"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm md:text-base opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="section-container py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to delivering excellence in every cake we create
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-primary-600" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-gray-50 py-20"
      >
        <div className="section-container text-center">
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
            Ready to Order Your Perfect Cake?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Browse our collection and let us make your celebration unforgettable
          </p>
          <motion.a
            href="/products"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block btn-primary text-lg px-8 py-4"
          >
            View Our Collection
          </motion.a>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
};

export default About;
