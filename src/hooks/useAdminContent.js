import { useState, useEffect, useCallback } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from '@/contexts/AuthContext';

const useAdminContent = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [pages, setPages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPage, setEditingPage] = useState(null);
  const [formData, setFormData] = useState({ title: '', slug: '', content: '', status: 'draft' });

  const fetchPages = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('site_content')
        .select('id, title, slug, status, updated_at, content')
        .order('updated_at', { ascending: false });

      if (error) throw error;
      setPages(data || []);
    } catch (error) {
      toast({ title: "Erreur de chargement", description: "Impossible de charger les pages. " + error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'title' && !editingPage) {
      setFormData(prev => ({ ...prev, slug: value.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '') }));
    }
  };

  const handleContentChange = (value) => {
    try {
      JSON.parse(value); 
      setFormData(prev => ({ ...prev, content: value }));
    } catch (e) {
      const jsonContent = JSON.stringify({ blocks: [{ key: 'block1', text: value, type: 'unstyled', depth: 0, inlineStyleRanges: [], entityRanges: [], data: {} }] });
      setFormData(prev => ({ ...prev, content: jsonContent }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast({ title: "Erreur", description: "Vous devez être connecté.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    let contentToSave = formData.content;
    try {
      JSON.parse(contentToSave);
    } catch (error) {
      contentToSave = JSON.stringify({ blocks: [{ key: 'block1', text: formData.content || '', type: 'unstyled', depth: 0, inlineStyleRanges: [], entityRanges: [], data: {} }] });
    }

    const pageData = {
      ...formData,
      content: contentToSave,
      author_id: user.id,
      updated_at: new Date().toISOString(),
      published_at: formData.status === 'published' ? new Date().toISOString() : null,
    };
    
    try {
      let response;
      if (editingPage) {
        response = await supabase.from('site_content').update(pageData).eq('id', editingPage.id).select();
      } else {
        response = await supabase.from('site_content').insert(pageData).select();
      }
      const { data, error } = response;

      if (error) throw error;
      
      toast({ title: editingPage ? "Page Modifiée" : "Page Créée", description: `La page "${data[0].title}" a été sauvegardée.` });
      fetchPages();
      setIsFormOpen(false);
      setEditingPage(null);
      setFormData({ title: '', slug: '', content: '', status: 'draft' });
    } catch (error) {
      toast({ title: "Erreur de sauvegarde", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (page) => {
    setEditingPage(page);
    let currentContent = '';
    if (page.content) {
      if (typeof page.content === 'string') {
        try {
          const parsedContent = JSON.parse(page.content);
          currentContent = parsedContent.blocks && parsedContent.blocks[0] ? parsedContent.blocks[0].text : page.content;
        } catch (e) {
          currentContent = page.content;
        }
      } else if (typeof page.content === 'object' && page.content.blocks && page.content.blocks[0]) {
        currentContent = page.content.blocks[0].text;
      } else {
        currentContent = JSON.stringify(page.content);
      }
    }
    setFormData({ title: page.title, slug: page.slug, content: currentContent, status: page.status });
    setIsFormOpen(true);
  };

  const handleDelete = async (pageId) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette page ?")) return;
    setIsLoading(true);
    try {
      const { error } = await supabase.from('site_content').delete().eq('id', pageId);
      if (error) throw error;
      toast({ title: "Page Supprimée", description: "La page a été supprimée avec succès." });
      fetchPages();
    } catch (error) {
      toast({ title: "Erreur de suppression", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const filteredPages = pages.filter(page => 
    page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    page.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const getPlainTextFromContent = (contentField) => {
    if (!contentField) return 'Aucun contenu';
    if (typeof contentField === 'string') {
      try {
        const parsed = JSON.parse(contentField);
        if (parsed.blocks && parsed.blocks.length > 0 && parsed.blocks[0].text) {
          return parsed.blocks[0].text.substring(0, 100) + (parsed.blocks[0].text.length > 100 ? '...' : '');
        }
      } catch (e) {
        return contentField.substring(0, 100) + (contentField.length > 100 ? '...' : '');
      }
    } else if (typeof contentField === 'object' && contentField.blocks && contentField.blocks[0] && contentField.blocks[0].text) {
      return contentField.blocks[0].text.substring(0, 100) + (contentField.blocks[0].text.length > 100 ? '...' : '');
    }
    return 'Contenu complexe ou non textuel';
  };

  return {
    pages,
    isLoading,
    searchTerm,
    setSearchTerm,
    isFormOpen,
    setIsFormOpen,
    editingPage,
    setEditingPage,
    formData,
    setFormData,
    handleInputChange,
    handleContentChange,
    handleSubmit,
    handleEdit,
    handleDelete,
    getPlainTextFromContent,
    filteredPages
  };
};

export default useAdminContent;