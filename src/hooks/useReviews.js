import { useState, useEffect } from 'react';

// Sample review data
const generateSampleReviews = (productId) => {
  const baseReviews = [
    {
      id: '1',
      productId: '1',
      userName: 'Jean Dupont',
      userImage: '',
      rating: 5,
      title: 'Excellent produit, très satisfait !',
      content: 'J\'ai acheté ce smartphone il y a un mois et je suis vraiment impressionné par sa qualité. L\'écran est magnifique, la batterie tient toute la journée et l\'appareil photo est exceptionnel. Je recommande vivement !',
      date: '2023-04-15T10:30:00Z',
      helpfulCount: 12,
      images: [1, 2]
    },
    {
      id: '2',
      productId: '1',
      userName: 'Marie Lambert',
      userImage: '',
      rating: 4,
      title: 'Très bon rapport qualité-prix',
      content: 'Pour le prix, ce smartphone offre d\'excellentes performances. L\'interface est fluide et réactive. Seul petit bémol : l\'autonomie de la batterie pourrait être meilleure. Mais dans l\'ensemble, je suis satisfaite de mon achat.',
      date: '2023-03-22T14:15:00Z',
      helpfulCount: 8,
      images: []
    },
    {
      id: '3',
      productId: '1',
      userName: 'Pierre Martin',
      userImage: '',
      rating: 3,
      title: 'Correct mais pas exceptionnel',
      content: 'Le téléphone fonctionne bien pour les tâches quotidiennes, mais j\'ai rencontré quelques bugs avec certaines applications. Le design est élégant, mais la finition plastique fait un peu cheap. Pas déçu, mais pas non plus impressionné.',
      date: '2023-05-10T09:45:00Z',
      helpfulCount: 3,
      images: []
    },
    {
      id: '4',
      productId: '1',
      userName: 'Sophie Dubois',
      userImage: '',
      rating: 5,
      title: 'Meilleur smartphone que j\'ai jamais eu !',
      content: 'Après avoir hésité longtemps, j\'ai finalement acheté ce modèle et je ne regrette absolument pas ! L\'appareil photo est incroyable, même en basse lumière. La reconnaissance faciale est rapide et précise. Je suis fan !',
      date: '2023-02-18T16:20:00Z',
      helpfulCount: 15,
      images: [1]
    },
    {
      id: '5',
      productId: '1',
      userName: 'Thomas Leroy',
      userImage: '',
      rating: 2,
      title: 'Déçu par la qualité',
      content: 'J\'ai reçu le produit avec un pixel mort sur l\'écran. Le service client a été difficile à joindre. Quand j\'ai finalement obtenu un remplacement, le nouveau téléphone avait des problèmes de surchauffe. Vraiment déçu par cette expérience.',
      date: '2023-01-05T11:10:00Z',
      helpfulCount: 7,
      images: []
    }
  ];
  
  // Return reviews for the specific product, or generate some if none exist
  const productReviews = baseReviews.filter(review => review.productId === productId);
  
  if (productReviews.length > 0) {
    return productReviews;
  } else {
    // Generate some generic reviews for products without specific reviews
    return [
      {
        id: `gen1-${productId}`,
        productId,
        userName: 'Client Satisfait',
        userImage: '',
        rating: 4,
        title: 'Bon produit, je recommande',
        content: 'Ce produit répond parfaitement à mes attentes. La qualité est au rendez-vous et la livraison a été rapide. Je suis très satisfait de mon achat.',
        date: '2023-03-10T10:00:00Z',
        helpfulCount: 5,
        images: []
      },
      {
        id: `gen2-${productId}`,
        productId,
        userName: 'Acheteur Régulier',
        userImage: '',
        rating: 5,
        title: 'Excellent rapport qualité-prix',
        content: 'J\'ai comparé plusieurs produits similaires avant de faire mon choix et je ne regrette pas. La qualité est excellente pour le prix. Je recommande vivement !',
        date: '2023-02-15T14:30:00Z',
        helpfulCount: 8,
        images: []
      },
      {
        id: `gen3-${productId}`,
        productId,
        userName: 'Nouveau Client',
        userImage: '',
        rating: 3,
        title: 'Correct mais pourrait être mieux',
        content: 'Le produit fonctionne comme prévu, mais la finition laisse un peu à désirer. Pour le prix, c\'est acceptable, mais j\'espérais un peu mieux.',
        date: '2023-04-05T09:15:00Z',
        helpfulCount: 2,
        images: []
      }
    ];
  }
};

export const useReviews = (productId) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate API call
    const fetchReviews = async () => {
      try {
        setLoading(true);
        
        // In a real app, this would be an API call
        // For now, we'll use the sample data with a delay to simulate network
        await new Promise(resolve => setTimeout(resolve, 400));
        
        const productReviews = generateSampleReviews(productId);
        setReviews(productReviews);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch reviews');
        setLoading(false);
      }
    };

    if (productId) {
      fetchReviews();
    }
  }, [productId]);

  // Add a new review
  const addReview = (reviewData) => {
    const newReview = {
      id: `new-${Date.now()}`,
      productId,
      ...reviewData,
      date: new Date().toISOString(),
      helpfulCount: 0
    };
    
    setReviews(prevReviews => [newReview, ...prevReviews]);
    
    // In a real app, this would be an API call to save the review
    return { success: true };
  };

  return {
    reviews,
    loading,
    error,
    addReview
  };
};