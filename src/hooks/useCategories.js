import { useState, useEffect } from 'react';

// Sample category data
const sampleCategories = [
  {
    id: 'electronics',
    name: 'Électronique',
    description: 'Smartphones, ordinateurs, tablettes et autres appareils électroniques',
    productCount: 156,
    image: 'electronics'
  },
  {
    id: 'fashion',
    name: 'Mode',
    description: 'Vêtements, chaussures et accessoires pour hommes et femmes',
    productCount: 243,
    image: 'fashion'
  },
  {
    id: 'home',
    name: 'Maison & Jardin',
    description: 'Meubles, décoration et articles pour la maison et le jardin',
    productCount: 189,
    image: 'home'
  },
  {
    id: 'beauty',
    name: 'Beauté & Santé',
    description: 'Produits de beauté, soins personnels et bien-être',
    productCount: 127,
    image: 'beauty'
  },
  {
    id: 'sports',
    name: 'Sports & Loisirs',
    description: 'Équipements sportifs, fitness et activités de plein air',
    productCount: 98,
    image: 'sports'
  },
  {
    id: 'books',
    name: 'Livres & Médias',
    description: 'Livres, films, musique et jeux vidéo',
    productCount: 215,
    image: 'books'
  }
];

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate API call
    const fetchCategories = async () => {
      try {
        setLoading(true);
        
        // In a real app, this would be an API call
        // For now, we'll use the sample data with a delay to simulate network
        await new Promise(resolve => setTimeout(resolve, 300));
        
        setCategories(sampleCategories);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch categories');
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Get a single category by ID
  const getCategoryById = (id) => {
    return categories.find(category => category.id === id) || null;
  };

  return {
    categories,
    loading,
    error,
    getCategoryById
  };
};