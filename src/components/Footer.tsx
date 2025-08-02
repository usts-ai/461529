import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer: React.FC = () => {
  const fadeInUp = {
    initial: { y: 60, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: { 
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-black text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Company Info */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xl font-bold text-red-500 mb-4">SimConnect</h3>
            <p className="text-gray-300 mb-4">
              Leader mondial de la distribution de cartes SIM internationales et téléphones mobiles pour particuliers et professionnels.
            </p>
            <div className="flex space-x-4 mt-6">
              <motion.a href="#" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <FiFacebook className="text-gray-300 hover:text-red-500 transition-colors w-5 h-5" />
              </motion.a>
              <motion.a href="#" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <FiTwitter className="text-gray-300 hover:text-red-500 transition-colors w-5 h-5" />
              </motion.a>
              <motion.a href="#" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <FiInstagram className="text-gray-300 hover:text-red-500 transition-colors w-5 h-5" />
              </motion.a>
              <motion.a href="#" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <FiLinkedin className="text-gray-300 hover:text-red-500 transition-colors w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xl font-bold text-red-500 mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-white hover:underline transition-colors"
                  whileHover={{ x: 5 }}
                >
                  À propos de nous
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-white hover:underline transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Nos services
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-white hover:underline transition-colors"
                  whileHover={{ x: 5 }}
                >
                  FAQ
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-white hover:underline transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Conditions générales
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-gray-300 hover:text-white hover:underline transition-colors"
                  whileHover={{ x: 5 }}
                >
                  Politique de confidentialité
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xl font-bold text-red-500 mb-4">Contactez-nous</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <FiMapPin className="mr-3 text-red-500 w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300">123 Boulevard International, 75008 Paris, France</span>
              </li>
              <li className="flex items-center">
                <FiPhone className="mr-3 text-red-500 w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300">+33 (0)1 23 45 67 89</span>
              </li>
              <li className="flex items-center">
                <FiMail className="mr-3 text-red-500 w-5 h-5 flex-shrink-0" />
                <span className="text-gray-300">contact@simconnect.com</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-xl font-bold text-red-500 mb-4">Newsletter</h3>
            <p className="text-gray-300 mb-4">
              Inscrivez-vous pour recevoir nos offres spéciales et nouveautés
            </p>
            <form className="mt-2">
              <div className="flex flex-col space-y-3">
                <input 
                  type="email" 
                  placeholder="Votre adresse email" 
                  className="bg-gray-800 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <motion.button 
                  type="submit" 
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  S'inscrire
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <p>© {new Date().getFullYear()} SimConnect. Tous droits réservés.</p>
          <p className="mt-2">
            Conçu avec passion pour offrir la meilleure expérience à nos clients du monde entier.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
