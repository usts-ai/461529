import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const CtaSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 to-black overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-red-600 rounded-full opacity-10"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-red-600 rounded-full opacity-10"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <svg viewBox="0 0 1026 1026" fill="none" className="w-full h-full absolute opacity-5">
            <g>
              <path d="M513 1025C796.66 1025 1025 796.66 1025 513C1025 229.34 796.66 1 513 1C229.34 1 1 229.34 1 513C1 796.66 229.34 1025 513 1025Z" stroke="white" strokeOpacity="0.5" strokeWidth="1" />
              <path d="M513 820C683.587 820 820 683.587 820 513C820 342.413 683.587 206 513 206C342.413 206 206 342.413 206 513C206 683.587 342.413 820 513 820Z" stroke="white" strokeOpacity="0.5" strokeWidth="1" />
              <path d="M513 615C571.542 615 619 567.542 619 509C619 450.458 571.542 403 513 403C454.458 403 407 450.458 407 509C407 567.542 454.458 615 513 615Z" stroke="white" strokeOpacity="0.5" strokeWidth="1" />
            </g>
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Prêt à <span className="text-red-500">rester connecté</span> partout dans le monde ?
          </motion.h2>
          
          <motion.p 
            className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Découvrez nos solutions de connectivité adaptées à vos besoins internationaux. Que vous soyez voyageur, expatrié ou entreprise, nous avons la solution idéale pour vous.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.button 
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-medium flex items-center justify-center transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Obtenir votre carte SIM
              <FiArrowRight className="ml-2" />
            </motion.button>
            
            <motion.button 
              className="border border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-lg font-medium transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Comparer nos plans
            </motion.button>
          </motion.div>
          
          <motion.div 
            className="mt-10 text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p>Livraison rapide • Assistance 24/7 • Satisfaction garantie</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
