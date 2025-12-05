import { Link } from 'react-router-dom';
import { Car, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Car className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-display font-bold">
                Rent<span className="text-primary-400">Wheels</span>
              </span>
            </Link>
            <p className="text-secondary-400 text-sm leading-relaxed">
              Premium car rental service offering the best vehicles for your journey. 
              Experience comfort, luxury, and reliability with every ride.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-secondary-400 hover:text-primary-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Car Listing', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to="/" className="text-secondary-400 hover:text-primary-400 transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-bold mb-6">Legal</h3>
            <ul className="space-y-3">
              {['Terms & Conditions', 'Privacy Policy', 'Cookie Policy', 'FAQs', 'Help Center'].map((item) => (
                <li key={item}>
                  <Link to="/" className="text-secondary-400 hover:text-primary-400 transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-secondary-400 text-sm">
                <MapPin className="h-5 w-5 text-primary-500 shrink-0" />
                <span>1234 Car Rental Avenue, New York, NY 10001, USA</span>
              </li>
              <li className="flex items-center space-x-3 text-secondary-400 text-sm">
                <Phone className="h-5 w-5 text-primary-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-secondary-400 text-sm">
                <Mail className="h-5 w-5 text-primary-500 shrink-0" />
                <span>support@rentwheels.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-secondary-500 text-sm">
            © {new Date().getFullYear()} RentWheels. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/" className="text-secondary-500 hover:text-white text-sm">Privacy</Link>
            <Link to="/" className="text-secondary-500 hover:text-white text-sm">Terms</Link>
            <Link to="/" className="text-secondary-500 hover:text-white text-sm">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
