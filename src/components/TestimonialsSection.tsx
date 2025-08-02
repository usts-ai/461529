import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
  country: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sophie Laurent",
    role: "Directrice Marketing",
    company: "TechVoyage SAS",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80",
    quote: "Les cartes SIM internationales de SimConnect ont considérablement facilité nos déplacements professionnels. Mes équipes restent connectées partout dans le monde sans se soucier des frais d'itinérance exorbitants.",
    rating: 5,
    country: "France"
  },
  {
    id: 2,
    name: "Thomas Moreau",
    role: "Entrepreneur",
    company: "Startup Innovate",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80",
    quote: "J'ai commandé une carte SIM pour mon voyage d'affaires en Asie et j'ai été impressionné par la qualité du réseau et la simplicité d'utilisation. Le service client a été réactif quand j'ai eu besoin d'assistance.",
    rating: 4,
    country: "Belgique"
  },
  {
    id: 3,
    name: "Marie Dupont",
    role: "Blogueuse Voyage",
    company: "TravelWithMe",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80",
    quote: "Grâce à SimConnect, je reste connectée avec mes abonnés pendant mes voyages. La couverture réseau est excellente même dans des destinations reculées. Je recommande vivement leurs services!",
    rating: 5,
    country: "Canada"
  },
  {
    id: 4,
    name: "Jean-Pierre Martin",
    role: "Directeur Commercial",
    company: "Global Trading Co",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80",
    quote: "Nous équipons toute notre équipe commerciale avec les solutions SimConnect. Leur plateforme de gestion nous permet de suivre facilement la consommation et d'optimiser nos coûts de communication.",
    rating: 5,
    country: "Suisse"
  }
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 8000);
    
    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-sm font-semibold text-red-500 uppercase tracking-wider mb-2">
            Témoignages
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ce que nos clients disent</h2>
          <p className="max-w-2xl mx-auto text-gray-300">
            Découvrez les expériences de nos clients satisfaits du monde entier qui font confiance à SimConnect pour leurs besoins de connectivité.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Background Elements */}
            <div className="absolute -top-10 -left-10 w-20 h-20 bg-red-600 rounded-full opacity-10"></div>
            <div className="absolute -bottom-10 -right-10 w-20 h-20 bg-red-600 rounded-full opacity-10"></div>
            <div className="absolute top-20 right-10 w-12 h-12 bg-red-600 rounded-full opacity-10"></div>
            
            <div className="relative bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl">
              {/* Testimonial Slider */}
              <div className="relative overflow-hidden min-h-[300px]">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.id}
                    className="absolute inset-0 flex flex-col justify-center"
                    initial={{ opacity: 0, x: 100 }}
                    animate={{
                      opacity: activeIndex === index ? 1 : 0,
                      x: activeIndex === index ? 0 : 100,
                      zIndex: activeIndex === index ? 10 : 0
                    }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                  >
                    <div className="flex items-center justify-center mb-6">
                      <div className="relative">
                        <motion.img 
                          src={testimonial.avatar} 
                          alt={testimonial.name}
                          className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-red-500"
                          whileHover={{ scale: 1.05 }}
                        />
                        <div className="absolute -bottom-2 -right-2 bg-red-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                          {testimonial.country === "France" ? "🇫🇷" : 
                           testimonial.country === "Belgique" ? "🇧🇪" : 
                           testimonial.country === "Canada" ? "🇨🇦" : 
                           testimonial.country === "Suisse" ? "🇨🇭" : "🌍"}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center mb-6">
                      {[...Array(5)].map((_, i) => (
                        <svg 
                          key={i} 
                          className={`w-5 h-5 mx-0.5 ${i < testimonial.rating ? 'text-yellow-500' : 'text-gray-400'}`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    <motion.blockquote 
                      className="text-center text-lg md:text-xl italic mb-6 text-gray-200"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                    >
                      "{testimonial.quote}"
                    </motion.blockquote>

                    <div className="text-center">
                      <h4 className="text-lg font-semibold text-white">{testimonial.name}</h4>
                      <p className="text-gray-400">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Navigation Dots */}
              <div className="flex justify-center mt-8 space-x-2">
                {testimonials.map((_, index) => (
                  <motion.button
                    key={index}
                    className={`w-3 h-3 rounded-full ${activeIndex === index ? 'bg-red-600' : 'bg-gray-400'}`}
                    onClick={() => handleDotClick(index)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          <motion.div 
            className="flex flex-col items-center md:items-start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-4xl md:text-5xl font-bold text-red-500">5000+</span>
            <p className="text-gray-300">Clients satisfaits</p>
          </motion.div>

          <div className="hidden md:block w-px h-16 bg-gray-700"></div>

          <motion.div 
            className="flex flex-col items-center md:items-start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-4xl md:text-5xl font-bold text-red-500">100+</span>
            <p className="text-gray-300">Pays couverts</p>
          </motion.div>

          <div className="hidden md:block w-px h-16 bg-gray-700"></div>

          <motion.div 
            className="flex flex-col items-center md:items-start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-4xl md:text-5xl font-bold text-red-500">99%</span>
            <p className="text-gray-300">Taux de satisfaction</p>
          </motion.div>

          <div className="hidden md:block w-px h-16 bg-gray-700"></div>

          <motion.div 
            className="flex flex-col items-center md:items-start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="text-4xl md:text-5xl font-bold text-red-500">24/7</span>
            <p className="text-gray-300">Support client</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
