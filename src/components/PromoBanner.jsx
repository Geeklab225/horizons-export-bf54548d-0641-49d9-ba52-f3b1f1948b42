import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const PromoBanner = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Special Offer of the Moment</h2>
            <p className="text-lg opacity-90 mb-6">
              Enjoy a 20% discount on all items from the new collection. Offer valid until the end of the month.
            </p>
            <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-white/90">
              <Link to="/products?category=promotions">
                Take advantage now
              </Link>
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <img  
              alt="Special promotion" 
              className="rounded-lg shadow-xl"
             src="https://images.unsplash.com/photo-1641803216631-47d43eb4f35e" />
            
            <motion.div
              initial={{ rotate: -5, y: 20 }}
              animate={{ rotate: 0, y: 0 }}
              transition={{ 
                repeat: Infinity, 
                repeatType: "reverse", 
                duration: 2 
              }}
              className="absolute -top-6 -right-6 bg-yellow-500 text-black p-3 rounded-full shadow-lg"
            >
              <p className="font-bold text-xl">-20%</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;