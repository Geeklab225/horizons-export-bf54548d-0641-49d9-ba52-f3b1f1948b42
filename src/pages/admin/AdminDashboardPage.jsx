import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Users, FileText, Image, BarChart2 } from 'lucide-react';

const AdminDashboardPage = () => {
  const stats = [
    { title: "Visiteurs (30j)", value: "1,234", icon: Users, color: "text-blue-500", bgColor: "bg-blue-100" },
    { title: "Pages de Contenu", value: "15", icon: FileText, color: "text-green-500", bgColor: "bg-green-100" },
    { title: "Médias Téléchargés", value: "78", icon: Image, color: "text-purple-500", bgColor: "bg-purple-100" },
    { title: "Dons Récoltés (Mois)", value: "€ 2,500", icon: BarChart2, color: "text-orange-500", bgColor: "bg-orange-100" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">Tableau de Bord Administrateur</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className={`p-2 rounded-md ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">+2.1% depuis le mois dernier</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Activité Récente</CardTitle>
            <CardDescription>Dernières modifications et ajouts.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="text-sm"><span className="font-semibold">Nouvel article:</span> "Notre impact en 2024" publié.</li>
              <li className="text-sm"><span className="font-semibold">Média ajouté:</span> image "enfants_souriants.jpg".</li>
              <li className="text-sm"><span className="font-semibold">Page modifiée:</span> "Qui sommes-nous ?" mise à jour.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Raccourcis</CardTitle>
            <CardDescription>Accès rapide aux actions courantes.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col space-y-3">
            <button className="text-left p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md">Ajouter un nouvel article</button>
            <button className="text-left p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md">Télécharger un média</button>
            <button className="text-left p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md">Gérer les utilisateurs</button>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};

export default AdminDashboardPage;