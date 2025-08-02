import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';

const HeroSection: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start("visible");
  }, [controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { 
        duration: 1, 
        ease: [0.6, 0.05, -0.01, 0.9],
        delay: 0.4
      }
    }
  };

  const shapeVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (custom: number) => ({
      opacity: 0.8,
      scale: 1,
      transition: { 
        duration: 0.8, 
        delay: custom * 0.2
      }
    })
  };

  return (
    <div className="relative bg-gradient-to-r from-gray-900 to-black overflow-hidden min-h-screen flex items-center">
      {/* Animated Background Shapes */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-red-600 filter blur-3xl opacity-20"
        variants={shapeVariants}
        custom={1}
        initial="hidden"
        animate="visible"
      />
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-72 h-72 rounded-full bg-blue-600 filter blur-3xl opacity-10"
        variants={shapeVariants}
        custom={2}
        initial="hidden"
        animate="visible"
      />
      <motion.div
        className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-yellow-500 filter blur-3xl opacity-10"
        variants={shapeVariants}
        custom={3}
        initial="hidden"
        animate="visible"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <motion.div 
            className="lg:w-1/2"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            <motion.span 
              className="inline-block bg-red-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4"
              variants={itemVariants}
            >
              Leader dans la connectivité internationale
            </motion.span>
            
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              variants={itemVariants}
            >
              Connectez-vous <span className="text-red-500">partout</span> dans le monde
            </motion.h1>
            
            <motion.p 
              className="text-gray-300 text-lg mb-8 max-w-lg"
              variants={itemVariants}
            >
              Des cartes SIM internationales et des téléphones mobiles de qualité pour rester connecté où que vous soyez. Solutions professionnelles pour entreprises et particuliers.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4"
              variants={itemVariants}
            >
              <motion.button 
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-medium flex items-center transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Découvrir nos produits
                <FiChevronRight className="ml-2" />
              </motion.button>
              
              <motion.button 
                className="border border-gray-400 text-white hover:border-white px-8 py-3 rounded-lg font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Nos services
              </motion.button>
            </motion.div>

            <motion.div 
              className="flex items-center gap-4 mt-12"
              variants={itemVariants}
            >
              <div className="flex -space-x-2">
                <img 
                  className="w-10 h-10 rounded-full border-2 border-gray-800" 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80" 
                  alt="User"
                />
                <img 
                  className="w-10 h-10 rounded-full border-2 border-gray-800" 
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80" 
                  alt="User"
                />
                <img 
                  className="w-10 h-10 rounded-full border-2 border-gray-800" 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80" 
                  alt="User"
                />
              </div>
              <div className="text-sm text-gray-300">
                <span className="font-semibold text-white block">+5000</span>
                clients satisfaits
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="lg:w-1/2 flex justify-center"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="relative">
              {/* Main Image */}
              <img 
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                alt="Smartphone avec carte SIM" 
                className="rounded-2xl shadow-2xl z-20 relative"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
              
              {/* Floating elements */}
              <motion.div 
                className="absolute -top-5 -left-5 bg-white p-4 rounded-lg shadow-xl z-30"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ 
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut"
                }}
              >
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="font-medium">Signal mondial</span>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-5 -right-5 bg-white p-4 rounded-lg shadow-xl z-30"
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -2, 0]
                }}
                transition={{ 
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut"
                }}
              >
                <div className="text-center">
                  <span className="text-sm text-gray-500">Disponible dans</span>
                  <div className="font-bold text-xl">+100 Pays</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ 
          y: [0, 10, 0],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ 
          repeat: Infinity,
          duration: 2,
          ease: "easeInOut"
        }}
      >
        <div className="flex flex-col items-center">
          <span className="text-gray-400 text-sm mb-2">Découvrir plus</span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <motion.div 
              className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2"
              animate={{ 
                y: [0, 15, 0]
              }}
              transition={{ 
                repeat: Infinity,
                duration: 2,
                ease: "easeInOut"
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
