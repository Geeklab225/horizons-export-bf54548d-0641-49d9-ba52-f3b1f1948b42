import React from 'react';
import { Button } from '@/components/ui/button';

const PaymentMethods = () => {
  // Sample payment data - replace with actual data logic
  const paymentMethods = [
    { id: 'pm_1', type: 'Carte Visa', details: '**** **** **** 4242', expiry: '12/25' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-6">Méthodes de paiement</h2>
      {paymentMethods.length > 0 ? (
        <div className="space-y-4 mb-6">
          {paymentMethods.map(method => (
            <div key={method.id} className="border dark:border-gray-700 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 h-8 bg-gray-200 dark:bg-gray-700 rounded mr-4"></div> {/* Placeholder for card icon */}
                <div>
                  <div className="font-medium">{method.type} se terminant par {method.details.slice(-4)}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Expire le {method.expiry}</div>
                </div>
              </div>
              <div>
                <Button variant="outline" size="sm" className="mr-2">Modifier</Button>
                <Button variant="destructive" size="sm">Supprimer</Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
         <p className="text-gray-500 dark:text-gray-400 mb-4">Aucune méthode de paiement enregistrée.</p>
      )}
      <Button>Ajouter une méthode de paiement</Button>
    </div>
  );
};

export default PaymentMethods;