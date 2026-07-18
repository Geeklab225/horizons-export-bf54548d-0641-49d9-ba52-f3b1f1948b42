import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const ContentFormDialog = ({
  isOpen,
  setIsOpen,
  editingPage,
  setEditingPage,
  formData,
  setFormData,
  handleInputChange,
  handleContentChange,
  handleSubmit,
  isLoading
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={(openStatus) => {
        setIsOpen(openStatus);
        if (!openStatus) {
            setEditingPage(null);
            setFormData({ title: '', slug: '', content: '', status: 'draft' });
        }
    }}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{editingPage ? "Modifier la Page" : "Ajouter une Nouvelle Page"}</DialogTitle>
          <DialogDescription>
            {editingPage ? "Modifiez les détails de la page." : "Remplissez les informations pour la nouvelle page."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div>
            <Label htmlFor="title">Titre</Label>
            <Input id="title" name="title" value={formData.title} onChange={handleInputChange} required />
          </div>
          <div>
            <Label htmlFor="slug">Slug (URL)</Label>
            <Input id="slug" name="slug" value={formData.slug} onChange={handleInputChange} required />
          </div>
          <div>
            <Label htmlFor="content">Contenu (Texte brut ou JSON pour contenu riche)</Label>
            <Textarea id="content" name="content" value={typeof formData.content === 'object' ? JSON.stringify(formData.content) : formData.content} onChange={(e) => handleContentChange(e.target.value)} rows={8} />
            <p className="text-xs text-gray-500 mt-1">Pour un contenu riche, collez une structure JSON valide (ex: de Draft.js). Sinon, écrivez du texte simple.</p>
          </div>
          <div>
            <Label htmlFor="status">Statut</Label>
            <select id="status" name="status" value={formData.status} onChange={handleInputChange} className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600">
              <option value="draft">Brouillon</option>
              <option value="published">Publié</option>
            </select>
          </div>
          <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="outline">Annuler</Button>
            </DialogClose>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (editingPage ? "Sauvegarde..." : "Création...") : (editingPage ? "Sauvegarder les Modifications" : "Créer la Page")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ContentFormDialog;