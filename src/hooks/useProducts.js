import { useState, useEffect } from 'react';

// Sample product data
const sampleProducts = [
  {
    id: '1',
    name: 'Smartphone XYZ Pro',
    description: 'Le dernier smartphone avec un écran AMOLED 6.5", processeur octa-core, 8GB RAM et 128GB de stockage.',
    price: 699.99,
    discount: 10,
    stock: 15,
    rating: 4.7,
    reviewCount: 124,
    category: 'electronics',
    featured: true,
    isNew: true,
    images: [1, 2, 3, 4]
  },
  {
    id: '2',
    name: 'Casque Audio Sans Fil',
    description: 'Casque audio avec réduction de bruit active, autonomie de 30 heures et son haute définition.',
    price: 199.99,
    discount: 0,
    stock: 8,
    rating: 4.5,
    reviewCount: 89,
    category: 'electronics',
    featured: true,
    isNew: false,
    images: [1, 2]
  },
  {
    id: '3',
    name: 'Sneakers Sport Premium',
    description: 'Chaussures de sport légères et confortables, parfaites pour la course ou le fitness.',
    price: 89.99,
    discount: 15,
    stock: 23,
    rating: 4.3,
    reviewCount: 56,
    category: 'fashion',
    featured: false,
    isNew: true,
    images: [1, 2, 3]
  },
  {
    id: '4',
    name: 'Montre Connectée Fitness',
    description: 'Montre intelligente avec suivi d\'activité, mesure du rythme cardiaque et notifications smartphone.',
    price: 149.99,
    discount: 5,
    stock: 12,
    rating: 4.6,
    reviewCount: 78,
    category: 'electronics',
    featured: true,
    isNew: false,
    images: [1, 2]
  },
  {
    id: '5',
    name: 'Sac à Dos Voyage',
    description: 'Sac à dos spacieux et résistant à l\'eau avec compartiment pour ordinateur portable et multiples poches.',
    price: 59.99,
    discount: 0,
    stock: 31,
    rating: 4.4,
    reviewCount: 42,
    category: 'fashion',
    featured: false,
    isNew: false,
    images: [1, 2]
  },
  {
    id: '6',
    name: 'Tablette Ultra HD',
    description: 'Tablette 10.5" avec écran Ultra HD, processeur rapide et batterie longue durée.',
    price: 349.99,
    discount: 12,
    stock: 7,
    rating: 4.8,
    reviewCount: 65,
    category: 'electronics',
    featured: true,
    isNew: true,
    images: [1, 2, 3]
  },
  {
    id: '7',
    name: 'Veste Imperméable',
    description: 'Veste légère et imperméable, parfaite pour les activités de plein air par temps variable.',
    price: 79.99,
    discount: 0,
    stock: 19,
    rating: 4.2,
    reviewCount: 37,
    category: 'fashion',
    featured: false,
    isNew: false,
    images: [1, 2]
  },
  {
    id: '8',
    name: 'Enceinte Bluetooth Portable',
    description: 'Enceinte portable avec son stéréo puissant, résistante à l\'eau et autonomie de 12 heures.',
    price: 129.99,
    discount: 8,
    stock: 14,
    rating: 4.5,
    reviewCount: 93,
    category: 'electronics',
    featured: false,
    isNew: true,
    images: [1, 2, 3]
  },
  {
    id: '9',
    name: 'Lunettes de Soleil Premium',
    description: 'Lunettes de soleil avec protection UV complète et monture légère en titane.',
    price: 119.99,
    discount: 0,
    stock: 22,
    rating: 4.3,
    reviewCount: 28,
    category: 'fashion',
    featured: false,
    isNew: false,
    images: [1, 2]
  },
  {
    id: '10',
    name: 'Caméra Action 4K',
    description: 'Caméra d\'action 4K étanche avec stabilisation d\'image et grand angle.',
    price: 249.99,
    discount: 15,
    stock: 9,
    rating: 4.7,
    reviewCount: 51,
    category: 'electronics',
    featured: true,
    isNew: false,
    images: [1, 2, 3, 4]
  },
  {
    id: '11',
    name: 'Robot Aspirateur Intelligent',
    description: 'Robot aspirateur avec cartographie intelligente, contrôle via application et autonomie de 120 minutes.',
    price: 299.99,
    discount: 10,
    stock: 5,
    rating: 4.6,
    reviewCount: 74,
    category: 'home',
    featured: false,
    isNew: true,
    images: [1, 2]
  },
  {
    id: '12',
    name: 'Ensemble de Cuisine Premium',
    description: 'Set de 5 ustensiles de cuisine en acier inoxydable avec support.',
    price: 49.99,
    discount: 0,
    stock: 27,
    rating: 4.4,
    reviewCount: 39,
    category: 'home',
    featured: false,
    isNew: false,
    images: [1, 2]
  }
];

export const useProducts = (initialFilters = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);

  useEffect(() => {
    // Simulate API call
    const fetchProducts = async () => {
      try {
        setLoading(true);
        
        // In a real app, this would be an API call
        // For now, we'll use the sample data with a delay to simulate network
        await new Promise(resolve => setTimeout(resolve, 500));
        
        setProducts(sampleProducts);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch products');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Get a single product by ID
  const getProductById = (id) => {
    return products.find(product => product.id === id) || null;
  };

  // Filter products based on criteria
  const filterProducts = (filterCriteria) => {
    setFilters(filterCriteria);
    
    // In a real app, this might be an API call with the filters
    // For now, we'll filter the local data
    // This would be implemented based on your specific filter needs
  };

  return {
    products,
    loading,
    error,
    getProductById,
    filterProducts,
    filters
  };
};