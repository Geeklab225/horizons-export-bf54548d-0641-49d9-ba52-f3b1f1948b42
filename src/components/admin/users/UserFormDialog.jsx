import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';

const UserFormDialog = ({ isOpen, setIsOpen, editingUser, setEditingUser, formData, setFormData, isLoading: parentIsLoading, fetchUsers, adminUser }) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [password, setPassword] = useState(''); // For new user creation

  useEffect(() => {
    if (editingUser) {
      setFormData({
        full_name: editingUser.full_name || '',
        email: editingUser.email || '',
        role: editingUser.role || 'user',
      });
      setPassword(''); // Clear password field when editing
    } else {
      // Reset form for new user creation
      setFormData({ full_name: '', email: '', role: 'user' });
      setPassword('');
    }
  }, [editingUser, setFormData]);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!adminUser || !adminUser.isAdmin) {
      toast({ title: "Non autorisé", description: "Action réservée aux administrateurs.", variant: "destructive" });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      if (editingUser) {
        // Update existing user profile
        const { data, error } = await supabase
          .from('profiles')
          .update({ 
            full_name: formData.full_name,
            role: formData.role, 
            updated_at: new Date().toISOString() 
          })
          .eq('id', editingUser.id)
          .select();

        if (error) throw error;
        toast({ title: "Utilisateur Modifié", description: `Le profil de ${data[0].email} a été mis à jour.` });
      } else {
        // Create new user (Invite user)
        if (!formData.email || !password || !formData.full_name) {
          toast({ title: "Champs requis", description: "Veuillez fournir l'email, le nom complet et un mot de passe temporaire.", variant: "destructive" });
          setIsSubmitting(false);
          return;
        }

        const { data: inviteData, error: inviteError } = await supabase.auth.admin.createUser({
          email: formData.email,
          password: password,
          email_confirm: true, // User will need to confirm their email
          user_metadata: {
            full_name: formData.full_name,
            // The role will be set by the trigger `handle_new_user_with_role` or a subsequent update
          }
        });

        if (inviteError) throw inviteError;

        // After user is created in auth.users, the trigger `handle_new_user` should create their profile.
        // We might need to explicitly set the role if the trigger doesn't handle it or if we want a specific default.
        // For now, assuming the trigger sets a default role (e.g., 'user'), or we can update it.
        // If the `handle_new_user_with_role` trigger is set up to use `formData.role` from `user_metadata`,
        // we should pass it in `user_metadata` above.
        // Let's assume the trigger `handle_new_user` sets the role to 'user' by default.
        // If we want to set a specific role during creation via admin:
        if (inviteData.user && formData.role !== 'user') {
            const { error: profileRoleError } = await supabase
                .from('profiles')
                .update({ role: formData.role })
                .eq('id', inviteData.user.id);
            if (profileRoleError) {
                console.warn("Could not set role for new user, but user created:", profileRoleError.message);
                toast({ title: "Utilisateur créé avec rôle par défaut", description: `L'utilisateur ${formData.email} a été créé. Le rôle n'a pas pu être défini initialement. Modifiez-le manuellement.`, variant: "warning" });
            } else {
                 toast({ title: "Utilisateur Invité", description: `L'utilisateur ${formData.email} a été créé et invité avec le rôle ${formData.role}. Il recevra un email pour confirmer son compte et définir son mot de passe.` });
            }
        } else if (inviteData.user) {
            toast({ title: "Utilisateur Invité", description: `L'utilisateur ${formData.email} a été créé et invité. Il recevra un email pour confirmer son compte et définir son mot de passe.` });
        }
      }

      fetchUsers();
      setIsOpen(false);
      setEditingUser(null);
    } catch (error) {
      console.error("User form submit error:", error);
      toast({ title: "Erreur de sauvegarde", description: error.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const dialogTitle = editingUser ? "Modifier l'Utilisateur" : "Créer un Nouvel Utilisateur";
  const dialogDescription = editingUser ? "Modifiez les informations de l'utilisateur." : "Créez un nouveau compte membre. Un email d'invitation sera envoyé.";

  return (
    <Dialog open={isOpen} onOpenChange={(openStatus) => {
      setIsOpen(openStatus);
      if (!openStatus) {
        setEditingUser(null); 
        setFormData({ full_name: '', email: '', role: 'user' });
        setPassword('');
      }
    }}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{dialogTitle}</DialogTitle>
          <DialogDescription>{dialogDescription}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleFormSubmit} className="space-y-4 py-4">
          <div>
            <Label htmlFor="full_name">Nom complet</Label>
            <Input id="full_name" name="full_name" value={formData.full_name} onChange={handleInputChange} required />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required disabled={!!editingUser} />
          </div>
          {!editingUser && (
            <div>
              <Label htmlFor="password">Mot de passe (temporaire, min. 6 caractères)</Label>
              <Input id="password" name="password" type="password" value={password} onChange={handlePasswordChange} required={!editingUser} />
            </div>
          )}
          <div>
            <Label htmlFor="role">Rôle</Label>
            <select 
              id="role" 
              name="role" 
              value={formData.role} 
              onChange={handleInputChange} 
              className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
              disabled={editingUser?.id === adminUser?.id && editingUser?.role === 'admin'}
            >
              <option value="user">Membre</option>
              <option value="admin">Admin</option>
            </select>
            {editingUser?.id === adminUser?.id && editingUser?.role === 'admin' && (
              <p className="text-xs text-muted-foreground mt-1">Vous ne pouvez pas changer votre propre rôle d'administrateur.</p>
            )}
          </div>
          <DialogFooter>
            <DialogClose asChild><Button type="button" variant="outline">Annuler</Button></DialogClose>
            <Button type="submit" disabled={isSubmitting || parentIsLoading}>
              {isSubmitting ? "Sauvegarde..." : (editingUser ? "Sauvegarder les Modifications" : "Créer Utilisateur")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UserFormDialog;