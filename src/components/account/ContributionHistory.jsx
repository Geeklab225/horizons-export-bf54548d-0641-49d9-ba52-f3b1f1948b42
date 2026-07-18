import React from 'react';
import { Button } from '@/components/ui/button';
import { Package } from 'lucide-react';

const ContributionHistory = () => {
  // Sample contribution data - replace with actual data logic
  const contributions = [
    { id: 'DON-001', date: '2024-01-15', amount: 50.00, type: 'Mensuel' },
    { id: 'DON-002', date: '2023-12-01', amount: 100.00, type: 'Ponctuel' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-6">Historique des Contributions</h2>
      {contributions.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b dark:border-gray-700">
                <th className="text-left py-3 px-4">ID Contribution</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-left py-3 px-4">Montant</th>
                <th className="text-left py-3 px-4">Type</th>
                <th className="text-left py-3 px-4">Reçu</th>
              </tr>
            </thead>
            <tbody>
              {contributions.map((contribution) => (
                <tr key={contribution.id} className="border-b dark:border-gray-700">
                  <td className="py-4 px-4 font-medium">{contribution.id}</td>
                  <td className="py-4 px-4">{new Date(contribution.date).toLocaleDateString()}</td>
                  <td className="py-4 px-4">{contribution.amount.toFixed(2)} €</td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      contribution.type === 'Mensuel'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                    }`}>
                      {contribution.type}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <Button variant="outline" size="sm">Télécharger</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-8">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Aucune contribution</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Vous n'avez pas encore fait de contribution.
          </p>
          <Button asChild>
            <a href="/faire-un-don">Faire un don</a>
          </Button>
        </div>
      )}
    </div>
  );
};

export default ContributionHistory;