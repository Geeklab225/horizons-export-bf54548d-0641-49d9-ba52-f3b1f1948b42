import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit3, Trash2, FileText } from 'lucide-react';

const ContentList = ({ pages, isLoading, searchTerm, handleEdit, handleDelete, getPlainTextFromContent, onAddNew }) => {
  if (isLoading) {
    return (
      <div className="text-center py-10">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p>Chargement des pages...</p>
      </div>
    );
  }

  if (pages.length === 0) {
    return (
      <div className="text-center py-10 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <FileText size={48} className="mx-auto text-gray-400 mb-4" />
        <h3 className="text-xl font-semibold mb-2">Aucune page trouvée</h3>
        <p className="text-gray-500 dark:text-gray-400">
          {searchTerm ? "Essayez avec d'autres mots-clés ou " : "Commencez par "}
          <Button variant="link" className="p-0 h-auto" onClick={onAddNew}>
            créer votre première page de contenu.
          </Button>
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {pages.map((page, index) => (
        <motion.div
          key={page.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
            <CardHeader>
              <CardTitle className="truncate">{page.title}</CardTitle>
              <CardDescription className="text-xs">
                Slug: /{page.slug} <br/>
                Dernière modification: {new Date(page.updated_at).toLocaleDateString()}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-gray-600 dark:text-gray-300 break-words">
                {getPlainTextFromContent(page.content)}
              </p>
              <p className={`mt-2 text-sm font-medium ${page.status === 'published' ? 'text-green-600' : 'text-yellow-600'}`}>
                Statut: {page.status === 'published' ? 'Publié' : 'Brouillon'}
              </p>
            </CardContent>
            <CardFooter className="flex justify-end space-x-2 pt-4 border-t dark:border-gray-700">
              <Button variant="outline" size="sm" onClick={() => handleEdit(page)}>
                <Edit3 size={16} className="mr-1" /> Modifier
              </Button>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(page.id)} disabled={isLoading}>
                <Trash2 size={16} className="mr-1" /> Supprimer
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
    </div>
  );
};

export default ContentList;