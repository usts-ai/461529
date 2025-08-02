import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { products, categories, Product } from '../data/products';
import { FiShoppingCart, FiHeart, FiStar, FiCheck } from 'react-icons/fi';

const FeaturedProducts: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-100 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-sm font-semibold text-red-600 uppercase tracking-wider mb-2">
            Découvrez nos produits
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos produits populaires</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Des produits de haute qualité sélectionnés pour répondre à vos besoins de connectivité internationale. Livraison express dans plus de 100 pays.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.button
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === 'all' 
                ? 'bg-red-600 text-white shadow-md' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            onClick={() => setActiveCategory('all')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Tous les produits
          </motion.button>
          
          {categories.map(category => (
            <motion.button
              key={category.id}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category.id 
                  ? 'bg-red-600 text-white shadow-md' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {filteredProducts.map(product => (
            <motion.div 
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
              variants={itemVariants}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              whileHover={{
                y: -10,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
              }}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden h-48 sm:h-64">
                <motion.img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  initial={{ scale: 1 }}
                  animate={{ 
                    scale: hoveredProduct === product.id ? 1.1 : 1 
                  }}
                  transition={{ duration: 0.5 }}
                />
                
                {product.bestSeller && (
                  <div className="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">
                    BEST-SELLER
                  </div>
                )}
                
                {product.discountPrice && (
                  <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                    PROMO
                  </div>
                )}
                
                <motion.div 
                  className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center gap-2 opacity-0"
                  animate={{ 
                    opacity: hoveredProduct === product.id ? 1 : 0 
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.button 
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md"
                    whileHover={{ scale: 1.1, backgroundColor: "#fee2e2" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FiHeart className="text-red-600" />
                  </motion.button>
                  <motion.button 
                    className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shadow-md"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FiShoppingCart className="text-white" />
                  </motion.button>
                </motion.div>
              </div>
              
              {/* Product Info */}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-gray-900 line-clamp-1">{product.name}</h3>
                  <div className="flex items-center">
                    <FiStar className="h-4 w-4 text-yellow-500 mr-1" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                  {product.description}
                </p>
                
                {product.countryCode && (
                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <span className="mr-1">
                      {product.countryCode === 'INT' ? '🌎' : 
                      product.countryCode === 'EU' ? '🇪🇺' : 
                      product.countryCode === 'APAC' ? '🌏' : '🌎'}
                    </span>
                    <span>
                      {product.countryCode === 'INT' ? 'International' : 
                      product.countryCode === 'EU' ? 'Europe' : 
                      product.countryCode === 'APAC' ? 'Asie-Pacifique' : 'Amérique du Nord'}
                    </span>
                  </div>
                )}
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex flex-col">
                    {product.discountPrice ? (
                      <>
                        <span className="text-lg font-bold text-red-600">
                          {product.discountPrice.toFixed(2)} €
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          {product.price.toFixed(2)} €
                        </span>
                      </>
                    ) : (
                      <span className="text-lg font-bold text-gray-900">
                        {product.price.toFixed(2)} €
                      </span>
                    )}
                  </div>
                  
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    product.stock > 50 ? 'bg-green-100 text-green-800' : 
                    product.stock > 10 ? 'bg-yellow-100 text-yellow-800' : 
                    'bg-red-100 text-red-800'
                  }`}>
                    {product.stock > 50 ? 'En stock' : 
                     product.stock > 10 ? 'Stock limité' : 
                     'Presque épuisé'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.button 
            className="bg-white text-red-600 border-2 border-red-600 hover:bg-red-600 hover:text-white transition-colors duration-300 font-medium rounded-lg px-8 py-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les produits
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
