import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, ArrowRight, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/components/ui/use-toast';
import CartItem from '@/components/CartItem';

const CartPage = () => {
  const { cartItems, clearCart, getCartTotal } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const handleClearCart = () => {
    clearCart();
    toast({
      title: 'Cart cleared',
      description: 'All items have been removed from your cart.',
    });
  };
  
  const handleCheckout = () => {
    navigate('/checkout');
  };
  
  // Calculate totals
  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      
      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">
                  Items ({cartItems.reduce((total, item) => total + item.quantity, 0)})
                </h2>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                  onClick={handleClearCart}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear cart
                </Button>
              </div>
              
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                <AnimatePresence>
                  {cartItems.map(item => (
                    <CartItem key={`${item.id}-${item.variant || 'default'}`} item={item} />
                  ))}
                </AnimatePresence>
              </div>
              
              <div className="mt-6">
                <Button asChild variant="outline" className="w-full sm:w-auto">
                  <Link to="/products">
                    Continue shopping
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Order summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 sticky top-24"
            >
              <h2 className="text-xl font-semibold mb-6">Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span>{subtotal.toFixed(2)} €</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Shipping costs</span>
                  {shipping === 0 ? (
                    <span className="text-green-500">Free</span>
                  ) : (
                    <span>{shipping.toFixed(2)} €</span>
                  )}
                </div>
                
                {shipping > 0 && subtotal < 50 && (
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {(50 - subtotal).toFixed(2)} € more for free shipping
                  </div>
                )}
                
                <div className="border-t pt-4 flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-xl text-primary">{total.toFixed(2)} €</span>
                </div>
              </div>
              
              <Button 
                className="w-full mb-4 flex items-center justify-center"
                onClick={handleCheckout}
              >
                Proceed to checkout
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <div className="text-sm text-gray-500 dark:text-gray-400">
                <p className="mb-2">We accept:</p>
                <div className="flex space-x-2">
                  <div className="w-10 h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="w-10 h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="w-10 h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="w-10 h-6 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 bg-white dark:bg-gray-800 rounded-lg shadow-sm"
        >
          <div className="flex justify-center mb-6">
            <ShoppingCart className="h-24 w-24 text-gray-300 dark:text-gray-600" />
          </div>
          <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
            It looks like you haven't added any items to your cart yet.
          </p>
          <Button asChild size="lg">
            <Link to="/products">
              Start shopping
            </Link>
          </Button>
        </motion.div>
      )}
    </div>
  );
};

export default CartPage;