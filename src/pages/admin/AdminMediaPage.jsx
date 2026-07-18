import React from 'react';
import { motion } from 'framer-motion';
import MediaList from '@/components/admin/media/MediaList';
import MediaUploadDialog from '@/components/admin/media/MediaUploadDialog';
import useAdminMedia from '@/hooks/useAdminMedia';
import { Button } from '@/components/ui/button';
import { UploadCloud, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';

const AdminMediaPage = () => {
  const {
    mediaItems,
    isLoading,
    isUploading,
    isFormOpen,
    setIsFormOpen,
    selectedFile,
    setSelectedFile,
    description,
    setDescription,
    searchTerm,
    setSearchTerm,
    handleFileChange,
    handleUpload,
    handleDelete,
    getFilePreview
  } = useAdminMedia();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Gestion des Médias</h1>
        <Button onClick={() => setIsFormOpen(true)}>
          <UploadCloud size={20} className="mr-2" />
          Télécharger un Média
        </Button>
      </div>

      <MediaUploadDialog
        isOpen={isFormOpen}
        setIsOpen={setIsFormOpen}
        selectedFile={selectedFile}
        setSelectedFile={setSelectedFile}
        description={description}
        setDescription={setDescription}
        handleFileChange={handleFileChange}
        handleUpload={handleUpload}
        isUploading={isUploading}
      />
      
      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <Input 
            type="text" 
            placeholder="Rechercher par nom de fichier..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
        />
      </div>

      <MediaList
        mediaItems={mediaItems}
        isLoading={isLoading}
        searchTerm={searchTerm}
        handleDelete={handleDelete}
        getFilePreview={getFilePreview}
        onUploadNew={() => setIsFormOpen(true)}
      />
    </motion.div>
  );
};

export default AdminMediaPage;