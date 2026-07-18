import React from 'react';
import { NavLink, Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { LayoutDashboard, FileText, Users, Image as Images, MessageSquare, LogOut, Loader2, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AdminSidebar = ({ handleLogout }) => {
  const navLinks = [
    { to: '/admin', text: 'Tableau de Bord', icon: LayoutDashboard },
    { to: '/admin/content', text: 'Contenu du Site', icon: FileText },
    { to: '/admin/users', text: 'Utilisateurs', icon: Users },
    { to: '/admin/media', text: 'Médias', icon: Images },
    { to: '/admin/comments', text: 'Commentaires', icon: MessageSquare },
  ];

  const getNavLinkClass = ({ isActive }) =>
    `flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
      isActive
        ? 'bg-primary text-primary-foreground'
        : 'text-muted-foreground hover:bg-muted hover:text-muted-foreground'
    }`;

  return (
    <aside className="w-64 flex-shrink-0 bg-background border-r flex flex-col">
      <div className="h-16 flex items-center justify-center border-b px-4">
        <h1 className="text-xl font-bold text-primary">Admin M4M</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navLinks.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === '/admin'} className={getNavLinkClass}>
            <link.icon className="mr-3 h-5 w-5" />
            {link.text}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t">
        <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-600" onClick={handleLogout}>
          <LogOut className="mr-3 h-5 w-5" />
          Déconnexion
        </Button>
      </div>
    </aside>
  );
};

const AdminLayout = () => {
  const { user, isAdmin, loading, logout } = useAuth();
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
       <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-gray-900 text-center p-4">
          <ShieldAlert className="h-16 w-16 text-destructive mb-4" />
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Accès non autorisé</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">Vous devez être administrateur pour accéder à cette page.</p>
          <Navigate to="/login" replace state={{ message: "Accès administrateur requis." }} />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-muted/40">
      <AdminSidebar handleLogout={logout} />
      <main className="flex-1 flex flex-col">
        <div className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;