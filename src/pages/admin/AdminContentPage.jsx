import React from 'react';
import { motion } from 'framer-motion';
import ContentList from '@/components/admin/content/ContentList';
import ContentFormDialog from '@/components/admin/content/ContentFormDialog';
import useAdminContent from '@/hooks/useAdminContent';
import { Button } from '@/components/ui/button';
import { PlusCircle, Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';

const AdminContentPage = () => {
  const {
    pages,
    isLoading,
    searchTerm,
    setSearchTerm,
    isFormOpen,
    setIsFormOpen,
    editingPage,
    formData,
    handleInputChange,
    handleContentChange,
    handleSubmit,
    handleEdit,
    handleDelete,
    getPlainTextFromContent,
    filteredPages,
    setEditingPage,
    setFormData
  } = useAdminContent();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Gestion du Contenu</h1>
        <ContentFormDialog
          isOpen={isFormOpen}
          setIsOpen={setIsFormOpen}
          editingPage={editingPage}
          setEditingPage={setEditingPage}
          formData={formData}
          setFormData={setFormData}
          handleInputChange={handleInputChange}
          handleContentChange={handleContentChange}
          handleSubmit={handleSubmit}
          isLoading={isLoading}
        />
        <Button onClick={() => { setEditingPage(null); setFormData({ title: '', slug: '', content: '', status: 'draft' }); setIsFormOpen(true); }}>
          <PlusCircle size={20} className="mr-2" />
          Ajouter une Page
        </Button>
      </div>

      <div className="mb-6 flex gap-2">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input 
            type="text" 
            placeholder="Rechercher par titre ou slug..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline"><Filter size={16} className="mr-2"/> Filtrer</Button>
      </div>
      
      <ContentList
        pages={filteredPages}
        isLoading={isLoading && pages.length === 0}
        searchTerm={searchTerm}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
        getPlainTextFromContent={getPlainTextFromContent}
        onAddNew={() => { setEditingPage(null); setFormData({ title: '', slug: '', content: '', status: 'draft' }); setIsFormOpen(true); }}
      />
    </motion.div>
  );
};

export default AdminContentPage;