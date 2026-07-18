import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center text-center min-h-[calc(100vh-200px)]">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
        className="p-8"
      >
        <AlertTriangle className="h-24 w-24 text-primary mx-auto mb-8" />
        
        <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
          404 - Page Not Found
        </h1>
        
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          Oops! It seems the page you are looking for does not exist or has been moved.
        </p>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button asChild size="lg" className="bg-gradient-to-r from-primary to-orange-400 hover:from-primary/90 hover:to-orange-400/90 text-white">
            <Link to="/">
              Return to Homepage
            </Link>
          </Button>
        </motion.div>
        
        <div className="mt-12">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            If you believe this is an error, feel free to <Link to="/contact" className="text-primary hover:underline">contact us</Link>.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;