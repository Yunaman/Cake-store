import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Award, Heart } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import api from '../utils/api';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const { data } = await api.get('/products?featured=true&limit=6');
      setFeaturedProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-pink-50 py-20 overflow-hidden">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block">
                <span className="text-primary-600 font-semibold text-lg bg-primary-50 px-4 py-2 rounded-full">
                  Welcome
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 leading-tight">
                Delicious Cake
                <br />
                <span className="text-primary-600">For Everyone</span>
              </h1>

              <p className="text-gray-600 text-lg max-w-lg">
                Land behold it created good saw after sheild. Our art hung signs 
                midst dominion creepeth morning.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="btn-primary flex items-center space-x-2">
                  <span>Explore Menu</span>
                  <ArrowRight size={20} />
                </Link>
                <a href="tel:+15551234567" className="btn-outline flex items-center space-x-2">
                  <span>📞 +1 (555) 123-4567</span>
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <div className="text-3xl font-bold text-primary-600">500+</div>
                  <div className="text-gray-600 text-sm">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">50+</div>
                  <div className="text-gray-600 text-sm">Cake Varieties</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-600">4.9</div>
                  <div className="text-gray-600 text-sm flex items-center">
                    <Star size={16} className="text-yellow-400 fill-current mr-1" />
                    Rating
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative animate-slide-up">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"
                  alt="Delicious Cake"
                  className="rounded-3xl shadow-2xl w-full"
                />
                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                      <Award className="text-primary-600" size={32} />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Premium Quality</div>
                      <div className="text-sm text-gray-600">100% Fresh Ingredients</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-10 -right-10 w-32 h-32 bg-primary-200 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-10 right-20 w-40 h-40 bg-pink-200 rounded-full blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>

        {/* Wave Shape */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Most Popular
            </span>
            <h2 className="text-4xl font-display font-bold text-gray-900 mt-2">
              Our Exclusive Cakes
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Discover our handcrafted selection of premium cakes, made with love and the finest ingredients
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="card animate-pulse">
                  <div className="bg-gray-200 h-64 w-full"></div>
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/products" className="btn-primary inline-flex items-center space-x-2">
              <span>View All Products</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <Clock className="text-primary-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Quick and reliable delivery right to your doorstep
              </p>
            </div>

            <div className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <Award className="text-primary-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                Made with the finest ingredients and love
              </p>
            </div>

            <div className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <Heart className="text-primary-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Custom Orders</h3>
              <p className="text-gray-600">
                Personalized cakes for your special occasions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="section-container text-center">
          <h2 className="text-4xl font-display font-bold mb-4">
            Ready to Order Your Perfect Cake?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Browse our collection and find the perfect cake for your celebration
          </p>
          <Link to="/products" className="btn-secondary inline-flex items-center space-x-2">
            <span>Order Now</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
