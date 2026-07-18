import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Share2, ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { useProducts } from '@/hooks/useProducts';
import { useReviews } from '@/hooks/useReviews';
import { useCart } from '@/contexts/CartContext';
import ProductGallery from '@/components/ProductGallery';
import ProductReviews from '@/components/ProductReviews';
import FeaturedProducts from '@/components/FeaturedProducts';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, loading, error } = useProducts();
  const { reviews, loading: reviewsLoading } = useReviews(id);
  const { addToCart } = useCart();
  const { toast } = useToast();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  // Fetch product data
  useEffect(() => {
    if (!loading) {
      const foundProduct = getProductById(id);
      if (foundProduct) {
        setProduct(foundProduct);
      }
    }
  }, [id, loading, getProductById]);
  
  // Handle quantity change
  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 1)) {
      setQuantity(newQuantity);
    }
  };
  
  // Handle add to cart
  const handleAddToCart = () => {
    if (!product) return;
    
    setIsAddingToCart(true);
    
    // Simulate API delay
    setTimeout(() => {
      addToCart(product, quantity, selectedVariant);
      
      toast({
        title: 'Product added to cart',
        description: `${product.name} has been added to your cart.`,
        duration: 3000,
      });
      
      setIsAddingToCart(false);
    }, 500);
  };
  
  // Handle buy now
  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };
  
  // Handle share
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.name,
        text: product?.description,
        url: window.location.href,
      })
        .catch((error) => console.log('Error sharing', error));
    } else {
      // Fallback
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: 'Link copied',
        description: 'The product link has been copied to the clipboard.',
      });
    }
  };
  
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Sorry, the product you are looking for does not exist or has been removed.
        </p>
        <Button onClick={() => navigate('/products')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to products
        </Button>
      </div>
    );
  }
  
  // Calculate final price with discount
  const finalPrice = product.discount 
    ? product.price * (1 - product.discount / 100) 
    : product.price;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="container mx-auto px-4 py-8"
    >
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-6">
        <button onClick={() => navigate('/')} className="hover:text-primary transition-colors">
          Home
        </button>
        <span className="mx-2">/</span>
        <button onClick={() => navigate('/products')} className="hover:text-primary transition-colors">
          Products
        </button>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-white">{product.name}</span>
      </div>
      
      {/* Product details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Product gallery */}
        <div>
          <ProductGallery 
            images={Array(product.images.length).fill(null).map((_, i) => i)} 
            productName={product.name} 
          />
        </div>
        
        {/* Product info */}
        <div>
          <div className="mb-4 flex items-center">
            {product.isNew && (
              <Badge className="mr-2 bg-green-500">New</Badge>
            )}
            {product.discount > 0 && (
              <Badge variant="destructive">-{product.discount}%</Badge>
            )}
          </div>
          
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          
          <div className="flex items-center mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-5 h-5 ${
                    star <= Math.round(product.rating)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-300'
                  }`}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <span className="ml-2 text-gray-600 dark:text-gray-400">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>
          
          <div className="mb-6">
            {product.discount > 0 ? (
              <div className="flex items-center">
                <span className="text-3xl font-bold text-primary">
                  {finalPrice.toFixed(2)} €
                </span>
                <span className="ml-3 text-lg text-gray-500 line-through">
                  {product.price.toFixed(2)} €
                </span>
                <span className="ml-3 text-sm bg-red-100 text-red-800 px-2 py-1 rounded">
                  Save {(product.price - finalPrice).toFixed(2)} €
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {product.price.toFixed(2)} €
              </span>
            )}
          </div>
          
          <div className="mb-6">
            <p className="text-gray-700 dark:text-gray-300">
              {product.description}
            </p>
          </div>
          
          {/* Stock status */}
          <div className="mb-6">
            {product.stock > 0 ? (
              <div className="flex items-center text-green-600">
                <Check className="h-5 w-5 mr-2" />
                <span>
                  {product.stock > 10
                    ? 'In stock'
                    : `Only ${product.stock} left in stock`}
                </span>
              </div>
            ) : (
              <div className="text-red-500">Out of stock</div>
            )}
          </div>
          
          {/* Quantity selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Quantity</label>
            <div className="flex items-center">
              <button
                className="w-10 h-10 rounded-l-md border border-gray-300 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                className="w-16 h-10 border-t border-b border-gray-300 text-center [-moz-appearance:_textfield] [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button
                className="w-10 h-10 rounded-r-md border border-gray-300 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button
              size="lg"
              className="flex-1"
              onClick={handleAddToCart}
              disabled={isAddingToCart || product.stock === 0}
            >
              {isAddingToCart ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Adding...
                </span>
              ) : (
                <>
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to cart
                </>
              )}
            </Button>
            
            <Button
              size="lg"
              variant="secondary"
              className="flex-1"
              onClick={handleBuyNow}
              disabled={isAddingToCart || product.stock === 0}
            >
              Buy now
            </Button>
          </div>
          
          {/* Additional actions */}
          <div className="flex space-x-4">
            <Button variant="outline" size="sm" className="flex items-center">
              <Heart className="mr-2 h-4 w-4" />
              Add to favorites
            </Button>
            
            <Button variant="outline" size="sm" className="flex items-center" onClick={handleShare}>
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
      </div>
      
      {/* Product details tabs */}
      <div className="mb-16">
        <Tabs defaultValue="description">
          <TabsList className="w-full border-b border-gray-200 dark:border-gray-700">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">
              Reviews ({reviews.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="py-6">
            <div className="prose prose-lg max-w-none dark:prose-invert">
              <p>
                {product.description}
              </p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget ultricies nisl nisl eget nisl.
              </p>
              <p>
                Nullam auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget ultricies nisl nisl eget nisl.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="specifications" className="py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Technical Specifications</h3>
                <ul className="space-y-2">
                  <li className="flex justify-between border-b pb-2">
                    <span className="text-gray-600 dark:text-gray-400">Brand</span>
                    <span className="font-medium">TechBrand</span>
                  </li>
                  <li className="flex justify-between border-b pb-2">
                    <span className="text-gray-600 dark:text-gray-400">Model</span>
                    <span className="font-medium">XYZ Pro</span>
                  </li>
                  <li className="flex justify-between border-b pb-2">
                    <span className="text-gray-600 dark:text-gray-400">Year</span>
                    <span className="font-medium">2023</span>
                  </li>
                  <li className="flex justify-between border-b pb-2">
                    <span className="text-gray-600 dark:text-gray-400">Warranty</span>
                    <span className="font-medium">2 years</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Package Contents</h3>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span>Main product</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span>User manual</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span>Power cable</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span>Warranty card</span>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="py-6">
            {reviewsLoading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : (
              <ProductReviews reviews={reviews} productId={product.id} />
            )}
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Related products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Similar Products</h2>
        <FeaturedProducts />
      </div>
    </motion.div>
  );
};

export default ProductDetailPage;