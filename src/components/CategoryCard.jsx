import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CategoryCard = ({ category }) => {
  return (
    <Link to={`/products?category=${category.id}`}>
      <motion.div
        whileHover={{ scale: 1.03 }}
        className="category-card relative rounded-lg overflow-hidden h-40 shadow-md"
      >
        <img  
          alt={`Category ${category.name}`} 
          className="w-full h-full object-cover"
         src="https://images.unsplash.com/photo-1674027392838-d85710a5121d" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 p-4 w-full">
          <h3 className="text-white text-lg font-bold">{category.name}</h3>
          <p className="text-white/80 text-sm">{category.productCount} products</p>
        </div>
      </motion.div>
    </Link>
  );
};

export default CategoryCard;