import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Clock, Award, ChevronRight } from 'lucide-react';
import CarCard from '../components/common/CarCard';

const Home = () => {
  // Mock data for featured cars
  const featuredCars = [
    {
      id: 1,
      name: 'Tesla Model S',
      brand: 'Tesla',
      price: 150,
      category: 'Luxury',
      image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.9,
      transmission: 'Auto',
      fuelType: 'Electric',
      seats: 5,
    },
    {
      id: 2,
      name: 'BMW M4 Competition',
      brand: 'BMW',
      price: 180,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 4.8,
      transmission: 'Auto',
      fuelType: 'Petrol',
      seats: 4,
    },
    {
      id: 3,
      name: 'Mercedes G-Wagon',
      brand: 'Mercedes',
      price: 250,
      category: 'SUV',
      image: 'https://images.unsplash.com/photo-1520050206274-a1ae83791ebc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      rating: 5.0,
      transmission: 'Auto',
      fuelType: 'Diesel',
      seats: 5,
    },
  ];

  const features = [
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary-600" />,
      title: 'Secure & Safe',
      description: 'Every car is fully insured and regularly inspected for your safety.',
    },
    {
      icon: <Clock className="h-8 w-8 text-primary-600" />,
      title: '24/7 Support',
      description: 'Our dedicated support team is available around the clock to assist you.',
    },
    {
      icon: <Award className="h-8 w-8 text-primary-600" />,
      title: 'Best Price Guarantee',
      description: 'We offer competitive rates and match any lower price you find.',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Luxury Car Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/90 to-secondary-900/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Drive Your <span className="text-primary-500">Dreams</span> Today
            </h1>
            <p className="text-xl text-secondary-200 mb-8 leading-relaxed">
              Experience the thrill of the open road with our premium fleet of luxury and sports cars. 
              Unbeatable prices, unlimited miles, and zero hidden fees.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/cars" className="btn btn-primary text-lg px-8 py-4">
                Browse Fleet
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/about" className="btn bg-white/10 backdrop-blur-md text-white border-white/20 hover:bg-white/20 text-lg px-8 py-4">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search Bar Section (Floating) */}
      <div className="relative z-20 -mt-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
        >
          <form className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary-700">Pick-up Location</label>
              <input type="text" placeholder="City, Airport, or Address" className="input-field" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary-700">Pick-up Date</label>
              <input type="date" className="input-field" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-secondary-700">Drop-off Date</label>
              <input type="date" className="input-field" />
            </div>
            <div className="flex items-end">
              <button type="submit" className="w-full btn btn-primary h-[42px]">
                Find Car
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">Why Choose RentWheels?</h2>
            <p className="text-secondary-600 max-w-2xl mx-auto">
              We prioritize your comfort and safety above all else. Here is what makes us the best choice for your next journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-secondary-100 hover:shadow-md transition-shadow"
              >
                <div className="bg-primary-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-secondary-900 mb-3">{feature.title}</h3>
                <p className="text-secondary-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">Featured Vehicles</h2>
              <p className="text-secondary-600">Explore our most popular premium rentals</p>
            </div>
            <Link to="/cars" className="hidden md:flex items-center text-primary-600 font-medium hover:text-primary-700">
              View All Cars
              <ChevronRight className="ml-1 h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CarCard car={car} />
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/cars" className="btn btn-outline w-full">
              View All Cars
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-500 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-accent blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-secondary-300 mb-10">
            Join thousands of satisfied customers who trust RentWheels for their travel needs. 
            Book your dream car today in just a few clicks.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="btn btn-primary text-lg px-8 py-4">
              Create Account
            </Link>
            <Link to="/contact" className="btn bg-white text-secondary-900 hover:bg-secondary-50 text-lg px-8 py-4">
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
