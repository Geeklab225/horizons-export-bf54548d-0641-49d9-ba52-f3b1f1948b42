import { useState, useCallback, useEffect, useMemo } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { File, Film, Music, Image as ImageIcon } from 'lucide-react';

const useAdminMedia = (bucketName = 'media') => {
  const [mediaItems, setMediaItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [description, setDescription] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const fetchMedia = useCallback(async () => {
    setIsLoading(true);
    const { data, error } = await supabase.storage.from(bucketName).list('', {
      limit: 100,
      offset: 0,
      sortBy: { column: 'created_at', order: 'desc' },
    });

    if (error) {
      toast({
        title: "Erreur de chargement des médias",
        description: error.message,
        variant: "destructive",
      });
      setMediaItems([]);
    } else {
      const mediaWithUrls = data.map(file => {
        const { data: { publicUrl } } = supabase.storage.from(bucketName).getPublicUrl(file.name);
        return { ...file, publicUrl };
      });
      setMediaItems(mediaWithUrls);
    }
    setIsLoading(false);
  }, [bucketName, toast]);

  useEffect(() => {
    fetchMedia();
  }, [fetchMedia]);

  const handleFileChange = (files) => {
    if (files && files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleUpload = useCallback(async () => {
    if (!selectedFile) return;
    setIsUploading(true);

    const fileExt = selectedFile.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error } = await supabase.storage.from(bucketName).upload(filePath, selectedFile, {
        upsert: false,
        // In a real app, you would get metadata from a form
        // For now, description is not stored with the file in Supabase storage metadata directly
    });

    if (error) {
      toast({
        title: `Erreur d'envoi pour ${selectedFile.name}`,
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Téléversement réussi",
        description: `Le fichier ${selectedFile.name} a été envoyé.`,
      });
      // Here you might want to save description to a 'media' table along with the filename.
      // This is not implemented as it requires a new table.
      fetchMedia(); 
      setIsFormOpen(false);
      setSelectedFile(null);
      setDescription('');
    }
    
    setIsUploading(false);
  }, [selectedFile, bucketName, toast, fetchMedia]);

  const handleDelete = useCallback(async (fileName) => {
    const { error } = await supabase.storage.from(bucketName).remove([fileName]);

    if (error) {
      toast({
        title: "Erreur de suppression",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Média supprimé",
        description: `Le fichier ${fileName} a été supprimé.`,
      });
      fetchMedia();
    }
  }, [bucketName, toast, fetchMedia]);

  const filteredMedia = useMemo(() => {
    return mediaItems.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
      // In a real app, you would also filter by description from your database table
    );
  }, [mediaItems, searchTerm]);

  const getFilePreview = (fileName) => {
      const extension = fileName.split('.').pop().toLowerCase();
      const file = mediaItems.find(f => f.name === fileName);

      if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(extension)) {
          return { preview: file?.publicUrl, icon: ImageIcon };
      }
      if (['mp4', 'webm', 'mov'].includes(extension)) {
          return { preview: null, icon: Film };
      }
      if (['mp3', 'wav', 'ogg'].includes(extension)) {
          return { preview: null, icon: Music };
      }
      return { preview: null, icon: File };
  };

  return { 
    mediaItems: filteredMedia, // Use filtered media for display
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
    getFilePreview,
  };
};

export default useAdminMedia;