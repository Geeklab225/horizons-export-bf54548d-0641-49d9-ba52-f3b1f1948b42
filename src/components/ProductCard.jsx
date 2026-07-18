import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/components/ui/use-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: 'Product added',
      description: `${product.name} has been added to your cart.`,
      duration: 3000,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="product-card bg-white dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700"
    >
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative h-48 overflow-hidden">
          <img  
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
           src="https://images.unsplash.com/photo-1675023112817-52b789fd2ef0" />
          
          {product.discount > 0 && (
            <Badge variant="destructive" className="absolute top-2 right-2">
              -{product.discount}%
            </Badge>
          )}
          
          {product.isNew && (
            <Badge className="absolute top-2 left-2 bg-green-500">
              New
            </Badge>
          )}
        </div>
        
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold line-clamp-2 text-gray-800 dark:text-gray-100">
              {product.name}
            </h3>
            <button className="text-gray-400 hover:text-red-500 transition-colors">
              <Heart size={18} />
            </button>
          </div>
          
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {product.discount > 0 ? (
                <>
                  <span className="text-lg font-bold text-primary">
                    {(product.price * (1 - product.discount / 100)).toFixed(2)} €
                  </span>
                  <span className="text-sm text-gray-400 line-through ml-2">
                    {product.price.toFixed(2)} €
                  </span>
                </>
              ) : (
                <span className="text-lg font-bold text-gray-800 dark:text-gray-100">
                  {product.price.toFixed(2)} €
                </span>
              )}
            </div>
            
            <Button
              size="sm"
              onClick={handleAddToCart}
              className="flex items-center gap-1"
            >
              <ShoppingCart size={16} />
              <span className="hidden sm:inline">Add</span>
            </Button>
          </div>
          
          {product.stock <= 5 && product.stock > 0 && (
            <p className="text-xs text-amber-600 mt-2">
              Only {product.stock} left in stock!
            </p>
          )}
          
          {product.stock === 0 && (
            <p className="text-xs text-red-500 mt-2">
              Out of stock
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;