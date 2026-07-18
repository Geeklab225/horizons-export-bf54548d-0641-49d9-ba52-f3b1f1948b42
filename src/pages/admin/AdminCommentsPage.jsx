import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Check, X, Trash2, Loader2 } from 'lucide-react';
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

const AdminCommentsPage = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const { toast } = useToast();

  const fetchComments = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('comments')
      .select(`
        id,
        content,
        created_at,
        status,
        profiles ( full_name, email )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      toast({
        title: "Erreur lors du chargement des commentaires",
        description: error.message,
        variant: "destructive",
      });
    } else {
      setComments(data);
    }
    setLoading(false);
  }, [toast]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleUpdateStatus = async (commentId, newStatus) => {
    setUpdatingId(commentId);
    const { error } = await supabase
      .from('comments')
      .update({ status: newStatus })
      .eq('id', commentId);

    if (error) {
      toast({
        title: "Erreur lors de la mise à jour",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Statut mis à jour",
        description: `Le commentaire a été ${newStatus === 'approved' ? 'approuvé' : 'rejeté'}.`,
      });
      fetchComments(); // Refresh list
    }
    setUpdatingId(null);
  };

  const handleDelete = async (commentId) => {
    setUpdatingId(commentId);
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', commentId);

    if (error) {
      toast({
        title: "Erreur lors de la suppression",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Commentaire supprimé",
        description: "Le commentaire a été supprimé avec succès.",
      });
      fetchComments(); // Refresh list
    }
    setUpdatingId(null);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return <Badge variant="success">Approuvé</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejeté</Badge>;
      case 'pending':
      default:
        return <Badge variant="secondary">En attente</Badge>;
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Gestion des Commentaires</h1>
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Auteur</TableHead>
                <TableHead>Commentaire</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {comments.map((comment) => (
                <TableRow key={comment.id}>
                  <TableCell>
                    <div className="font-medium">{comment.profiles.full_name}</div>
                    <div className="text-sm text-muted-foreground">{comment.profiles.email}</div>
                  </TableCell>
                  <TableCell className="max-w-sm">
                    <p className="truncate">{comment.content}</p>
                  </TableCell>
                  <TableCell>{getStatusBadge(comment.status)}</TableCell>
                  <TableCell>{new Date(comment.created_at).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    {updatingId === comment.id ? (
                      <Loader2 className="h-5 w-5 animate-spin ml-auto" />
                    ) : (
                      <div className="flex gap-2 justify-end">
                        {comment.status !== 'approved' && (
                          <Button size="icon" variant="ghost" onClick={() => handleUpdateStatus(comment.id, 'approved')} title="Approuver">
                            <Check className="h-4 w-4 text-green-500" />
                          </Button>
                        )}
                        {comment.status !== 'rejected' && (
                           <Button size="icon" variant="ghost" onClick={() => handleUpdateStatus(comment.id, 'rejected')} title="Rejeter">
                            <X className="h-4 w-4 text-orange-500" />
                          </Button>
                        )}
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button size="icon" variant="ghost" title="Supprimer">
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Cette action est irréversible et supprimera définitivement le commentaire.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Annuler</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(comment.id)} className="bg-red-600 hover:bg-red-700">
                                Supprimer
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {comments.length === 0 && (
            <p className="text-center py-8 text-gray-500">Aucun commentaire à afficher.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminCommentsPage;