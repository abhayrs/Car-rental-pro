import { motion } from 'framer-motion';
import { CheckCircle2, Users, Globe, Award } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Years Experience', value: '10+' },
    { label: 'Happy Customers', value: '50k+' },
    { label: 'Cities Covered', value: '100+' },
    { label: 'Fleet Size', value: '500+' },
  ];

  const team = [
    {
      name: 'John Smith',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Sarah Johnson',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Michael Chen',
      role: 'Fleet Manager',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-secondary-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-500 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-accent blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Redefining Car Rental
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-secondary-300 max-w-3xl mx-auto leading-relaxed"
          >
            We are on a mission to make premium mobility accessible, transparent, and hassle-free for everyone, everywhere.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-secondary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.value}</div>
                <div className="text-secondary-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
                Driven by Excellence
              </h2>
              <p className="text-secondary-600 text-lg mb-6 leading-relaxed">
                Founded in 2015, RentWheels started with a simple idea: car rental shouldn't be complicated. We wanted to create a service that we would want to use ourselves—one that prioritizes quality, transparency, and customer satisfaction above all else.
              </p>
              <p className="text-secondary-600 text-lg mb-8 leading-relaxed">
                Today, we operate in over 100 cities globally, connecting thousands of travelers with the perfect vehicle for their journey. Our commitment to excellence remains unchanged.
              </p>
              <div className="space-y-4">
                {[
                  'Premium fleet of maintained vehicles',
                  'Transparent pricing with no hidden fees',
                  '24/7 customer support and roadside assistance',
                  'Flexible booking and cancellation policies'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-primary-600 flex-shrink-0" />
                    <span className="text-secondary-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Car Fleet" 
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-accent/10 p-3 rounded-full">
                    <Award className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <div className="font-bold text-secondary-900">#1 Rated Service</div>
                    <div className="text-sm text-secondary-500">Customer Choice 2024</div>
                  </div>
                </div>
                <p className="text-secondary-600 text-sm">
                  Consistently rated 5 stars by our customers for service quality and vehicle condition.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">Meet Our Leadership</h2>
            <p className="text-secondary-600 max-w-2xl mx-auto">
              The passionate team behind RentWheels, dedicated to delivering the best car rental experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-xl mb-6 aspect-[3/4]">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="text-white">
                      <div className="font-bold text-lg">{member.name}</div>
                      <div className="text-sm opacity-90">{member.role}</div>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-secondary-900 text-center">{member.name}</h3>
                <p className="text-primary-600 font-medium text-center">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
