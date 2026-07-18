import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { motion } from 'framer-motion';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      updateQuantity(item.id, newQuantity);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col sm:flex-row items-start sm:items-center py-4 border-b border-gray-200 dark:border-gray-700"
    >
      <div className="flex-shrink-0 w-full sm:w-24 h-24 mb-4 sm:mb-0 sm:mr-4">
        <Link to={`/products/${item.id}`}>
          <img  
            alt={item.name} 
            className="w-full h-full object-cover rounded-md"
           src="https://images.unsplash.com/photo-1675023112817-52b789fd2ef0" />
        </Link>
      </div>
      
      <div className="flex-grow">
        <Link to={`/products/${item.id}`} className="hover:text-primary transition-colors">
          <h3 className="font-medium text-gray-900 dark:text-white">{item.name}</h3>
        </Link>
        
        {item.variant && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Variante: {item.variant}
          </p>
        )}
        
        <div className="flex flex-wrap items-center justify-between mt-2">
          <div className="flex items-center space-x-2 mt-2 sm:mt-0">
            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8"
              onClick={() => handleQuantityChange(item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              <Minus className="h-3 w-3" />
            </Button>
            
            <span className="w-8 text-center">{item.quantity}</span>
            
            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8"
              onClick={() => handleQuantityChange(item.quantity + 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          
          <div className="flex items-center mt-2 sm:mt-0">
            <span className="font-medium text-gray-900 dark:text-white mr-4">
              {(item.price * item.quantity).toFixed(2)} €
            </span>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
              onClick={() => removeFromCart(item.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CartItem;