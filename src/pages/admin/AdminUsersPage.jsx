import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Users as UsersIcon, PlusCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import UserList from '@/components/admin/users/UserList';
import UserFormDialog from '@/components/admin/users/UserFormDialog';
import { Card } from '@/components/ui/card';

const AdminUsersPage = () => {
  const { user: adminUser, isAdmin } = useAuth();
  const { toast } = useToast();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    role: 'user',
  });

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, email, role, created_at, avatar_url')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      toast({ title: "Erreur de chargement", description: "Impossible de charger les utilisateurs. " + error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (isAdmin) { // Only fetch users if current user is admin
      fetchUsers();
    } else {
      setIsLoading(false); // Stop loading if not admin
    }
  }, [fetchUsers, isAdmin]);

  const handleOpenNewUserForm = () => {
    setEditingUser(null); // Ensure we are in "create" mode
    setFormData({ full_name: '', email: '', role: 'user' }); // Reset form data
    setIsFormOpen(true);
  };

  const handleEditUser = (userToEdit) => {
    setEditingUser(userToEdit);
    setFormData({
      full_name: userToEdit.full_name || '',
      email: userToEdit.email || '',
      role: userToEdit.role || 'user',
    });
    setIsFormOpen(true);
  };

  const handleDeleteUser = async (userIdToDelete, userEmail) => {
    if (userIdToDelete === adminUser.id) {
      toast({ title: "Action impossible", description: "Vous ne pouvez pas supprimer votre propre compte administrateur.", variant: "destructive" });
      return;
    }
    if (!window.confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur ${userEmail} ? Cette action est irréversible et supprimera le compte d'authentification et le profil associé.`)) return;
    
    setIsLoading(true);
    try {
      // Attempt to delete the user from auth.users using an admin client (requires service_role key via Edge Function or server-side)
      // For client-side, this is a placeholder. Proper deletion requires an Edge Function.
      // Let's assume an Edge Function 'delete-auth-user' exists for this.
      const { error: authDeleteError } = await supabase.functions.invoke('delete-auth-user', {
        body: { userId: userIdToDelete }
      });

      if (authDeleteError) {
        // If Edge Function fails or doesn't exist, try to delete profile only as a fallback
        // This is not ideal as it orphans the auth.users entry.
        console.warn("Failed to delete auth user via Edge Function, attempting profile deletion only. Error:", authDeleteError.message);
        const { error: profileError } = await supabase
          .from('profiles')
          .delete()
          .eq('id', userIdToDelete);
        if (profileError) throw profileError;
        toast({ title: "Profil Utilisateur Supprimé (Partiel)", description: `Le profil de ${userEmail} a été supprimé, mais le compte d'authentification pourrait persister. Contactez le support.`, variant: "warning" });
      } else {
         toast({ title: "Utilisateur Supprimé", description: `L'utilisateur ${userEmail} (compte et profil) a été supprimé.` });
      }
      
      fetchUsers();
    } catch (error) {
      toast({ title: "Erreur de suppression", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangeRole = async (userIdToChange, newRole) => {
    if (userIdToChange === adminUser.id && newRole !== 'admin') {
      toast({ title: "Action impossible", description: "Vous ne pouvez pas changer votre propre rôle d'administrateur.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({ role: newRole, updated_at: new Date().toISOString() })
        .eq('id', userIdToChange)
        .select();
      
      if (error) throw error;
      toast({ title: "Rôle Modifié", description: `Le rôle de ${data[0].email} est maintenant ${newRole}.` });
      fetchUsers();
    } catch (error) {
      toast({ title: "Erreur de changement de rôle", description: error.message, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const filteredUsers = users.filter(u =>
    (u.full_name && u.full_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (u.email && u.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (!isAdmin && !isLoading) {
    return (
      <div className="text-center py-10">
        <h1 className="text-2xl font-bold text-red-600">Accès non autorisé</h1>
        <p>Vous devez être administrateur pour accéder à cette page.</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Gestion des Utilisateurs</h1>
        <Button onClick={handleOpenNewUserForm} className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white">
          <PlusCircle className="mr-2 h-5 w-5" /> Créer un Utilisateur
        </Button>
      </div>

      <div className="mb-6 flex gap-2">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Rechercher par nom ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {isLoading && users.length === 0 ? (
        <div className="text-center py-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Chargement des utilisateurs...</p>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <UsersIcon size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Aucun utilisateur trouvé</h3>
          <p className="text-gray-500 dark:text-gray-400">
            {searchTerm ? "Essayez avec d'autres mots-clés." : "Les utilisateurs apparaîtront ici une fois créés."}
          </p>
        </div>
      ) : (
        <Card>
          <UserList
            users={filteredUsers}
            adminUserId={adminUser?.id}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
            onChangeRole={handleChangeRole}
          />
        </Card>
      )}

      <UserFormDialog
        isOpen={isFormOpen}
        setIsOpen={setIsFormOpen}
        editingUser={editingUser}
        setEditingUser={setEditingUser}
        formData={formData}
        setFormData={setFormData}
        isLoading={isLoading}
        fetchUsers={fetchUsers}
        adminUser={adminUser}
      />
    </motion.div>
  );
};

export default AdminUsersPage;