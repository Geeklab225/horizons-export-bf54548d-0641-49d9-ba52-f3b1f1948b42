import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';

const ProductGallery = ({ images, productName }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  
  const handlePrevious = () => {
    setCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
  };
  
  const handleNext = () => {
    setCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
  };
  
  const handleThumbnailClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="relative rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-square">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <img  
              alt={`${productName} - Image ${currentIndex + 1}`} 
              className="w-full h-full object-contain"
             src="https://images.unsplash.com/photo-1632065509860-4fbcfc89ed7c" />
          </motion.div>
        </AnimatePresence>
        
        {/* Navigation arrows */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-black/50 hover:bg-white dark:hover:bg-black/70 rounded-full"
          onClick={handlePrevious}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-black/50 hover:bg-white dark:hover:bg-black/70 rounded-full"
          onClick={handleNext}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
        
        {/* Zoom button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 bottom-2 bg-white/80 dark:bg-black/50 hover:bg-white dark:hover:bg-black/70 rounded-full"
          onClick={() => setIsZoomed(true)}
        >
          <ZoomIn className="h-5 w-5" />
        </Button>
      </div>
      
      {/* Thumbnails */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {images.map((image, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0 ${
              currentIndex === index
                ? 'ring-2 ring-primary'
                : 'ring-1 ring-gray-200 dark:ring-gray-700'
            }`}
            onClick={() => handleThumbnailClick(index)}
          >
            <img  
              alt={`${productName} - Thumbnail ${index + 1}`} 
              className="w-full h-full object-cover"
             src="https://images.unsplash.com/photo-1613243555978-636c48dc653c" />
          </motion.button>
        ))}
      </div>
      
      {/* Zoom dialog */}
      <Dialog open={isZoomed} onOpenChange={setIsZoomed}>
        <DialogContent className="max-w-4xl w-[90vw] h-[80vh] p-0">
          <div className="relative w-full h-full flex items-center justify-center bg-black">
            <img  
              alt={`${productName} - Zoomed image`} 
              className="max-w-full max-h-full object-contain"
             src="https://images.unsplash.com/photo-1698650196517-422f641ffba1" />
            
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 rounded-full"
              onClick={handlePrevious}
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 rounded-full"
              onClick={handleNext}
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProductGallery;