import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Loader2, Trash2, File, Film, Music, Image as ImageIcon, Download, Copy, Info } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast'; // Import useToast

const MediaCard = ({ item, handleDelete, getFilePreview }) => {
  const { preview, icon: FileIcon } = getFilePreview(item.name);
  const { toast } = useToast();

  const copyUrlToClipboard = () => {
    navigator.clipboard.writeText(item.publicUrl);
    toast({
      title: "URL Copiée",
      description: "L'URL publique a été copiée dans le presse-papiers.",
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      className="relative group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
    >
      <div className="h-40 flex items-center justify-center bg-gray-100 dark:bg-gray-700 overflow-hidden">
        {preview ? (
          <img src={preview} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <FileIcon className="h-16 w-16 text-gray-400" />
        )}
      </div>
      <div className="p-4">
        <p className="text-sm font-medium text-gray-900 dark:text-white truncate" title={item.name}>
          {item.name}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {new Date(item.created_at).toLocaleDateString()}
        </p>
        <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2">
          <div className="flex flex-wrap gap-2 justify-center">
            <Button size="icon" variant="ghost" className="text-white hover:bg-white/20" asChild>
              <a href={item.publicUrl} target="_blank" rel="noopener noreferrer" title="Télécharger">
                <Download className="h-5 w-5" />
              </a>
            </Button>
            <Button size="icon" variant="ghost" className="text-white hover:bg-white/20" onClick={copyUrlToClipboard} title="Copier l'URL">
              <Copy className="h-5 w-5" />
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="icon" variant="ghost" className="text-red-400 hover:bg-red-500/20 hover:text-red-500" title="Supprimer">
                  <Trash2 className="h-5 w-5" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
                  <AlertDialogDescription>
                    Voulez-vous vraiment supprimer le fichier <span className="font-semibold">{item.name}</span>? Cette action est irréversible.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Annuler</AlertDialogCancel>
                  <AlertDialogAction onClick={() => handleDelete(item.name)} className="bg-destructive hover:bg-destructive/90">
                    Supprimer
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </motion.div>
  );
};


const MediaList = ({ mediaItems, isLoading, searchTerm, handleDelete, getFilePreview, onUploadNew }) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="ml-4 text-lg text-gray-600 dark:text-gray-300">Chargement des médias...</p>
      </div>
    );
  }

  if (mediaItems.length === 0 && !searchTerm) {
    return (
      <div className="text-center py-16 px-6 border-2 border-dashed rounded-lg">
        <Info className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">Aucun média trouvé</h3>
        <p className="mt-2 text-base text-gray-500 dark:text-gray-400">Commencez par téléverser votre premier fichier.</p>
        <div className="mt-6">
          <Button onClick={onUploadNew}>
            Téléverser un fichier
          </Button>
        </div>
      </div>
    );
  }
  
  if (mediaItems.length === 0 && searchTerm) {
      return (
          <div className="text-center py-16">
              <h3 className="text-xl font-semibold">Aucun résultat</h3>
              <p className="text-gray-500 mt-2">Aucun média ne correspond à votre recherche pour "{searchTerm}".</p>
          </div>
      );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      <AnimatePresence>
        {mediaItems.map(item => (
          <MediaCard key={item.id} item={item} handleDelete={handleDelete} getFilePreview={getFilePreview} />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MediaList;