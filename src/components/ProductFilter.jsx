import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { useCategories } from '@/hooks/useCategories';
import { X, Filter } from 'lucide-react';

const ProductFilter = ({ filters, setFilters }) => {
  const { categories } = useCategories();
  const [isOpen, setIsOpen] = useState(false);
  
  const handleCategoryChange = (categoryId) => {
    if (filters.categories.includes(categoryId)) {
      setFilters({
        ...filters,
        categories: filters.categories.filter(id => id !== categoryId)
      });
    } else {
      setFilters({
        ...filters,
        categories: [...filters.categories, categoryId]
      });
    }
  };
  
  const handlePriceChange = (value) => {
    setFilters({
      ...filters,
      priceRange: value
    });
  };
  
  const handleSortChange = (e) => {
    setFilters({
      ...filters,
      sort: e.target.value
    });
  };
  
  const clearFilters = () => {
    setFilters({
      categories: [],
      priceRange: [0, 1000],
      sort: 'newest'
    });
  };

  return (
    <>
      {/* Mobile filter button */}
      <div className="lg:hidden mb-4">
        <Button 
          onClick={() => setIsOpen(true)}
          className="w-full flex items-center justify-center"
          variant="outline"
        >
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>
      
      {/* Mobile filter drawer */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 lg:hidden"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="absolute right-0 top-0 h-full w-80 bg-white dark:bg-gray-900 p-4 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Filters</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            
            <div className="space-y-6">
              {/* Filter content - same as desktop but in mobile drawer */}
              <div>
                <h4 className="font-medium mb-3">Categories</h4>
                <div className="space-y-2">
                  {categories.map(category => (
                    <div key={category.id} className="flex items-center">
                      <Checkbox
                        id={`category-mobile-${category.id}`}
                        checked={filters.categories.includes(category.id)}
                        onCheckedChange={() => handleCategoryChange(category.id)}
                      />
                      <Label
                        htmlFor={`category-mobile-${category.id}`}
                        className="ml-2 text-sm cursor-pointer"
                      >
                        {category.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Price</h4>
                <div className="px-2">
                  <Slider
                    value={filters.priceRange}
                    min={0}
                    max={1000}
                    step={10}
                    onValueChange={handlePriceChange}
                    className="mb-4"
                  />
                  <div className="flex justify-between text-sm">
                    <span>{filters.priceRange[0]} €</span>
                    <span>{filters.priceRange[1]} €</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Sort by</h4>
                <select
                  value={filters.sort}
                  onChange={handleSortChange}
                  className="w-full p-2 border rounded-md bg-transparent"
                >
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="popular">Popularity</option>
                </select>
              </div>
              
              <Button onClick={clearFilters} variant="outline" className="w-full">
                Reset filters
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
      
      {/* Desktop filter sidebar */}
      <div className="hidden lg:block w-64 pr-8">
        <div className="sticky top-24 space-y-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Filters</h3>
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Reset
            </Button>
          </div>
          
          <div>
            <h4 className="font-medium mb-3">Categories</h4>
            <div className="space-y-2">
              {categories.map(category => (
                <div key={category.id} className="flex items-center">
                  <Checkbox
                    id={`category-${category.id}`}
                    checked={filters.categories.includes(category.id)}
                    onCheckedChange={() => handleCategoryChange(category.id)}
                  />
                  <Label
                    htmlFor={`category-${category.id}`}
                    className="ml-2 text-sm cursor-pointer"
                  >
                    {category.name}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-medium mb-3">Price</h4>
            <div className="px-2">
              <Slider
                value={filters.priceRange}
                min={0}
                max={1000}
                step={10}
                onValueChange={handlePriceChange}
                className="mb-4"
              />
              <div className="flex justify-between text-sm">
                <span>{filters.priceRange[0]} €</span>
                <span>{filters.priceRange[1]} €</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium mb-3">Sort by</h4>
            <select
              value={filters.sort}
              onChange={handleSortChange}
              className="w-full p-2 border rounded-md bg-transparent"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="popular">Popularity</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductFilter;