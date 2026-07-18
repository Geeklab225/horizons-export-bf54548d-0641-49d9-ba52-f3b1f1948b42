import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ThumbsUp, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const ProductReviews = ({ reviews, productId }) => {
  const [activeTab, setActiveTab] = useState('all');
  const { toast } = useToast();
  
  const filteredReviews = activeTab === 'all' 
    ? reviews 
    : reviews.filter(review => {
        const rating = parseInt(activeTab);
        return review.rating === rating;
      });
  
  const handleHelpful = (reviewId) => {
    toast({
      title: 'Thank you for your feedback',
      description: 'You marked this review as helpful.',
    });
  };
  
  const handleReport = (reviewId) => {
    toast({
      title: 'Review reported',
      description: 'Thank you for reporting this review. Our team will look into it.',
    });
  };
  
  // Calculate rating distribution
  const ratingCounts = [5, 4, 3, 2, 1].map(rating => {
    const count = reviews.filter(review => review.rating === rating).length;
    const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
    return { rating, count, percentage };
  });
  
  // Calculate average rating
  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {/* Average rating */}
        <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg text-center">
          <div className="text-4xl font-bold mb-2">{averageRating}</div>
          <div className="flex justify-center mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-5 w-5 ${
                  star <= Math.round(averageRating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Based on {reviews.length} reviews
          </p>
        </div>
        
        {/* Rating distribution */}
        <div className="md:col-span-2 bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
          <h3 className="font-semibold mb-4">Rating Distribution</h3>
          <div className="space-y-2">
            {ratingCounts.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center">
                <div className="w-12 text-sm">{rating} stars</div>
                <div className="flex-grow mx-3 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="h-full bg-primary"
                  />
                </div>
                <div className="w-10 text-sm text-right">{count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Review filters */}
      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="5">5 stars</TabsTrigger>
          <TabsTrigger value="4">4 stars</TabsTrigger>
          <TabsTrigger value="3">3 stars</TabsTrigger>
          <TabsTrigger value="2">2 stars</TabsTrigger>
          <TabsTrigger value="1">1 star</TabsTrigger>
        </TabsList>
        
        <TabsContent value={activeTab} className="mt-0">
          {filteredReviews.length > 0 ? (
            <div className="space-y-6">
              {filteredReviews.map((review) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-b border-gray-200 dark:border-gray-700 pb-6"
                >
                  <div className="flex items-start">
                    <Avatar className="h-10 w-10 mr-4">
                      <AvatarImage src={review.userImage} alt={review.userName} />
                      <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-grow">
                      <div className="flex items-center mb-1">
                        <span className="font-medium mr-2">{review.userName}</span>
                        <span className="text-gray-500 dark:text-gray-400 text-sm">
                          {new Date(review.date).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      
                      {review.title && (
                        <h4 className="font-semibold mb-1">{review.title}</h4>
                      )}
                      
                      <p className="text-gray-700 dark:text-gray-300 mb-3">
                        {review.content}
                      </p>
                      
                      {review.images && review.images.length > 0 && (
                        <div className="flex space-x-2 mb-3">
                          {review.images.map((image, index) => (
                            <div key={index} className="w-16 h-16 rounded-md overflow-hidden">
                              <img  
                                alt={`Review image ${index + 1}`} 
                                className="w-full h-full object-cover"
                               src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                            </div>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex space-x-4 text-sm">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex items-center text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                          onClick={() => handleHelpful(review.id)}
                        >
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          Helpful ({review.helpfulCount || 0})
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex items-center text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                          onClick={() => handleReport(review.id)}
                        >
                          <Flag className="h-4 w-4 mr-1" />
                          Report
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">
                No reviews match this filter.
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProductReviews;