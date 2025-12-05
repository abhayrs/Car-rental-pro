import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Header */}
      <div className="bg-secondary-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-secondary-400 text-lg max-w-2xl mx-auto">
            Have questions about our services or need assistance? Our team is here to help you 24/7.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-secondary-100"
            >
              <div className="bg-primary-50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Phone className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-2">Call Us</h3>
              <p className="text-secondary-600 mb-4">Available 24/7 for support</p>
              <a href="tel:+15551234567" className="text-primary-600 font-bold hover:underline text-lg">
                +1 (555) 123-4567
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-secondary-100"
            >
              <div className="bg-primary-50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Mail className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-2">Email Us</h3>
              <p className="text-secondary-600 mb-4">We reply within 2 hours</p>
              <a href="mailto:support@rentwheels.com" className="text-primary-600 font-bold hover:underline text-lg">
                support@rentwheels.com
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-xl shadow-lg border border-secondary-100"
            >
              <div className="bg-primary-50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <MapPin className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-2">Visit HQ</h3>
              <p className="text-secondary-600 mb-4">Monday - Friday, 9am - 6pm</p>
              <address className="not-italic text-secondary-900 font-medium">
                1234 Car Rental Avenue,<br />
                New York, NY 10001, USA
              </address>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-white rounded-xl shadow-lg border border-secondary-100 p-8 md:p-10"
          >
            <div className="flex items-center gap-3 mb-8">
              <MessageSquare className="h-6 w-6 text-primary-600" />
              <h2 className="text-2xl font-bold text-secondary-900">Send us a Message</h2>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-secondary-700">First Name</label>
                  <input type="text" className="input-field" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-secondary-700">Last Name</label>
                  <input type="text" className="input-field" placeholder="Doe" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-secondary-700">Email Address</label>
                  <input type="email" className="input-field" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-secondary-700">Phone Number</label>
                  <input type="tel" className="input-field" placeholder="+1 (555) 000-0000" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-secondary-700">Subject</label>
                <select className="input-field">
                  <option>General Inquiry</option>
                  <option>Booking Support</option>
                  <option>Partnership</option>
                  <option>Complaint</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-secondary-700">Message</label>
                <textarea rows="6" className="input-field resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-full md:w-auto px-8 py-3 text-base">
                Send Message
                <Send className="ml-2 h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      
      {/* Map Section (Placeholder) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-secondary-100 rounded-xl h-96 w-full flex items-center justify-center text-secondary-400">
          <div className="text-center">
            <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">Interactive Map Integration</p>
            <p className="text-sm">Google Maps / Mapbox would go here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
