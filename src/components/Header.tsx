import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiSearch, FiUser, FiGlobe, FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#' },
    { name: 'Cartes SIM', href: '#sim-cards' },
    { name: 'Téléphones', href: '#phones' },
    { name: 'Offres Spéciales', href: '#special-offers' },
    { name: 'À Propos', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <motion.div 
            className="flex-shrink-0 flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-2xl font-bold text-red-600">SimConnect</span>
          </motion.div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium ${
                  scrolled ? 'text-gray-800 hover:text-red-600' : 'text-gray-800 hover:text-red-600'
                } transition-colors`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.name}
              </motion.a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <motion.div 
              className="hidden sm:flex items-center px-3 py-2 border border-gray-300 rounded-full"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiSearch className="text-gray-500" />
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="ml-2 outline-none text-sm bg-transparent w-32"
              />
            </motion.div>

            <motion.div 
              className={`hidden sm:flex items-center ${scrolled ? 'text-gray-800' : 'text-gray-800'}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiGlobe className="w-5 h-5" />
              <span className="ml-1 text-sm font-medium">FR</span>
            </motion.div>

            <motion.div 
              className={`flex items-center ${scrolled ? 'text-gray-800' : 'text-gray-800'}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiUser className="w-5 h-5" />
            </motion.div>

            <motion.div 
              className={`flex items-center ${scrolled ? 'text-gray-800' : 'text-gray-800'}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiShoppingCart className="w-5 h-5" />
              <span className="ml-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
            </motion.div>

            {/* Mobile menu button */}
            <motion.div 
              className="md:hidden flex items-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? (
                  <FiX className="w-6 h-6 text-gray-800" />
                ) : (
                  <FiMenu className="w-6 h-6 text-gray-800" />
                )}
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div 
        className={`md:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: mobileMenuOpen ? 1 : 0,
          height: mobileMenuOpen ? 'auto' : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-white shadow-lg">
          <div className="px-4 py-2">
            <div className="flex items-center px-3 py-2 border border-gray-300 rounded-full">
              <FiSearch className="text-gray-500" />
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="ml-2 outline-none text-sm w-full"
              />
            </div>
          </div>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-4 py-2 text-base font-medium text-gray-800 hover:text-red-600 hover:bg-gray-50"
            >
              {link.name}
            </a>
          ))}
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;
