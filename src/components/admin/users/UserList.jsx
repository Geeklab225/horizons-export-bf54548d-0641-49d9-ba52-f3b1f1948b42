import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Edit, Trash2, ShieldCheck, UserCog } from 'lucide-react';

const UserList = ({ users, adminUserId, onEditUser, onDeleteUser, onChangeRole }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nom</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Rôle</TableHead>
          <TableHead>Inscrit le</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>
              <div className="flex items-center">
                <img 
                  src={user.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.full_name || user.email)}&background=random`} 
                  alt={user.full_name || user.email} 
                  className="h-8 w-8 rounded-full mr-3 object-cover"
                />
                {user.full_name || 'N/A'}
              </div>
            </TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                user.role === 'admin' ? 'bg-green-100 text-green-700 dark:bg-green-700 dark:text-green-100' : 'bg-blue-100 text-blue-700 dark:bg-blue-700 dark:text-blue-100'
              }`}>
                {user.role === 'admin' ? 'Admin' : 'Membre'}
              </span>
            </TableCell>
            <TableCell>{new Date(user.created_at).toLocaleDateString()}</TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Ouvrir menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => onEditUser(user)}>
                    <Edit className="mr-2 h-4 w-4" /> Modifier Profil
                  </DropdownMenuItem>
                  {user.role !== 'admin' && (
                    <DropdownMenuItem onClick={() => onChangeRole(user.id, 'admin')}>
                      <ShieldCheck className="mr-2 h-4 w-4" /> Promouvoir Admin
                    </DropdownMenuItem>
                  )}
                  {user.role === 'admin' && user.id !== adminUserId && (
                     <DropdownMenuItem onClick={() => onChangeRole(user.id, 'user')}>
                       <UserCog className="mr-2 h-4 w-4" /> Rétrograder Membre
                     </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                      onClick={() => onDeleteUser(user.id, user.email)} 
                      className="text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-800/50"
                      disabled={user.id === adminUserId}
                  >
                    <Trash2 className="mr-2 h-4 w-4" /> Supprimer Utilisateur
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default UserList;