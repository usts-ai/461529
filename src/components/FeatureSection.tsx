import React from 'react';
import { motion } from 'framer-motion';
import { FiGlobe, FiShield, FiCreditCard, FiTruck, FiHeadphones, FiRefreshCw } from 'react-icons/fi';

const FeatureSection: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };
  
  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const features = [
    {
      id: 1,
      icon: <FiGlobe className="w-6 h-6" />,
      title: "Connectivité Mondiale",
      description: "Nos cartes SIM fonctionnent dans plus de 100 pays sans frais d'itinérance supplémentaires."
    },
    {
      id: 2,
      icon: <FiShield className="w-6 h-6" />,
      title: "Sécurité Garantie",
      description: "Protection des données et transactions sécurisées pour tous vos achats et communications."
    },
    {
      id: 3,
      icon: <FiCreditCard className="w-6 h-6" />,
      title: "Prix Compétitifs",
      description: "Tarifs transparents et compétitifs pour toutes nos solutions de connectivité."
    },
    {
      id: 4,
      icon: <FiTruck className="w-6 h-6" />,
      title: "Livraison Express",
      description: "Livraison rapide dans le monde entier avec suivi en temps réel de votre colis."
    },
    {
      id: 5,
      icon: <FiHeadphones className="w-6 h-6" />,
      title: "Support 24/7",
      description: "Notre équipe multilingue est disponible jour et nuit pour vous assister."
    },
    {
      id: 6,
      icon: <FiRefreshCw className="w-6 h-6" />,
      title: "Recharges Faciles",
      description: "Rechargez votre crédit en quelques clics depuis notre plateforme en ligne."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-sm font-semibold text-red-600 uppercase tracking-wider mb-2">
            Pourquoi nous choisir
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Des services de qualité</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            Découvrez pourquoi des milliers de voyageurs et d'entreprises nous font confiance pour leurs besoins en connectivité internationale.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((feature) => (
            <motion.div 
              key={feature.id}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              variants={item}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="flex mb-4">
                <div className="bg-red-100 p-3 rounded-full text-red-600">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold mb-6">Prêt à rester connecté partout dans le monde ?</h3>
          <motion.button 
            className="bg-red-600 text-white hover:bg-red-700 transition-colors px-8 py-3 rounded-lg font-medium shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explorer nos solutions
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureSection;
