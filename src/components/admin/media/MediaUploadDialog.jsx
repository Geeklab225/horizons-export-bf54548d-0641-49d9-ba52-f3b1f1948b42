import React, { useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, UploadCloud, File as FileIcon } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";


const MediaUploadDialog = ({
  isOpen,
  setIsOpen,
  selectedFile,
  setSelectedFile,
  description,
  setDescription,
  handleFileChange,
  handleUpload,
  isUploading
}) => {
  const fileInputRef = useRef(null);
  const { toast } = useToast();

  const onDialogClose = (open) => {
    if (!isUploading) {
      setIsOpen(open);
      if (!open) {
        setSelectedFile(null);
        setDescription('');
      }
    } else {
        toast({
            title: "Téléversement en cours",
            description: "Veuillez attendre la fin du téléversement avant de fermer.",
            variant: "destructive"
        });
    }
  };
  
  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  }

  const onLocalFileChange = (e) => {
    handleFileChange(e.target.files);
    e.target.value = null; // Reset input to allow re-uploading the same file
  };


  return (
    <Dialog open={isOpen} onOpenChange={onDialogClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Télécharger un nouveau média</DialogTitle>
          <DialogDescription>
            Ajoutez un fichier à votre bibliothèque de médias. Il sera accessible publiquement via une URL.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="media-file">Fichier</Label>
            <div 
                className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 dark:border-gray-400/25 px-6 py-10 cursor-pointer"
                onClick={triggerFileSelect}
                onDrop={(e) => { e.preventDefault(); handleFileChange(e.dataTransfer.files); }}
                onDragOver={(e) => e.preventDefault()}
            >
              <div className="text-center">
                {selectedFile ? (
                    <>
                        <FileIcon className="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
                        <p className="mt-4 font-semibold text-gray-900 dark:text-white">{selectedFile.name}</p>
                        <p className="text-xs leading-5 text-gray-600 dark:text-gray-400">({(selectedFile.size / 1024).toFixed(2)} KB)</p>
                    </>
                ) : (
                    <>
                        <UploadCloud className="mx-auto h-12 w-12 text-gray-300" aria-hidden="true" />
                        <div className="mt-4 flex text-sm leading-6 text-gray-600 dark:text-gray-400">
                            <p className="pl-1">Glissez-déposez un fichier ou cliquez pour sélectionner</p>
                        </div>
                        <p className="text-xs leading-5 text-gray-600 dark:text-gray-400">PNG, JPG, GIF, MP4 jusqu'à 10MB</p>
                    </>
                )}
                
              </div>
            </div>
            <Input 
              id="media-file" 
              type="file" 
              className="hidden" 
              ref={fileInputRef}
              onChange={onLocalFileChange}
            />
          </div>
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="description">Description (Optionnel)</Label>
            <Textarea 
              id="description" 
              placeholder="Description courte du fichier..." 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isUploading}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onDialogClose(false)} disabled={isUploading}>
            Annuler
          </Button>
          <Button onClick={handleUpload} disabled={!selectedFile || isUploading}>
            {isUploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Téléversement...
              </>
            ) : "Téléverser le fichier"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default MediaUploadDialog;