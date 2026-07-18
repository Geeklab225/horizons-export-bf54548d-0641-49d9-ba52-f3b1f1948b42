import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Menu, X, FolderHeart as HandHeart, Home, Info, Target, Lightbulb, Mail, LogOut, LayoutDashboard, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { to: "/", text: "Home", icon: <Home size={18} /> },
    { to: "/about-us", text: "About Us", icon: <Info size={18} /> },
    { to: "/our-mission", text: "Our Mission", icon: <Target size={18} /> },
    { to: "/our-approach", text: "Our Approach", icon: <Lightbulb size={18} /> },
    { to: "/contact", text: "Contact", icon: <Mail size={18} /> },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md dark:bg-gray-900' : 'bg-white/80 backdrop-blur-md dark:bg-gray-900/80'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <img  alt="Millions for Missions Logo" className="h-12 w-auto" src="https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/d07f8ba554fe6752b0ad69135af627ac.jpg" />
            </motion.div>
            <span className="text-xl font-bold text-primary hidden sm:inline">Millions <span className="font-light">for</span> Missions</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} className="text-gray-700 hover:text-primary dark:text-gray-200 dark:hover:text-primary transition-colors text-sm lg:text-base">
                {link.text}
              </Link>
            ))}
             <Button asChild className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg text-sm lg:text-base">
              <a href="https://paypal.com/donate/?hosted_button_id=ckp8nmmvct2q4" target="_blank" rel="noopener noreferrer">
                <HandHeart className="mr-2 h-5 w-5" />
                Donate
              </a>
            </Button>
          </nav>

          <div className="hidden md:flex items-center space-x-3">
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <img 
                      src={user.profileData?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.profileData?.full_name || user.email)}&background=random&color=fff`} 
                      alt={user.profileData?.full_name || user.email} 
                      className="h-7 w-7 rounded-full object-cover"
                    />
                    <span className="text-sm hidden sm:inline">{user.profileData?.full_name || user.email?.split('@')[0]}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>{user.profileData?.full_name || user.email}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/account">
                      <Settings className="mr-2 h-4 w-4" /> My Account
                    </Link>
                  </DropdownMenuItem>
                  {user.isAdmin && (
                     <DropdownMenuItem asChild>
                       <Link to="/admin">
                         <LayoutDashboard className="mr-2 h-4 w-4" /> Admin Dashboard
                       </Link>
                     </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-900/50">
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="outline" size="sm">
                <Link to="/login">
                  <User className="mr-2 h-4 w-4" />
                  Member Area
                </Link>
              </Button>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <Button asChild size="sm" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white mr-2">
                <a href="https://paypal.com/donate/?hosted_button_id=ckp8nmmvct2q4" target="_blank" rel="noopener noreferrer">
                    <HandHeart className="h-4 w-4" />
                </a>
            </Button>
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-primary dark:text-gray-200 dark:hover:text-primary transition-colors"
              aria-label="Open menu"
            >
              {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white dark:bg-gray-900 shadow-lg absolute w-full"
        >
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-3">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center py-2 text-gray-700 hover:text-primary dark:text-gray-200 dark:hover:text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {React.cloneElement(link.icon, { className: "mr-3" })}
                  {link.text}
                </Link>
              ))}
              
              <hr className="my-3 dark:border-gray-700"/>

              {loading ? (
                <div className="flex items-center py-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary mr-3"></div>
                  Loading...
                </div>
              ) : user ? (
                <>
                  <Link to="/account" className="flex items-center py-2 text-gray-700 hover:text-primary dark:text-gray-200 dark:hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                    <Settings className="mr-3 h-5 w-5" /> My Account
                  </Link>
                   {user.isAdmin && (
                     <Link to="/admin" className="flex items-center py-2 text-gray-700 hover:text-primary dark:text-gray-200 dark:hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                       <LayoutDashboard className="mr-3 h-5 w-5" /> Admin Dashboard
                    </Link>
                  )}
                  <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="flex items-center py-2 text-left text-red-600 hover:text-red-700 dark:text-red-500 dark:hover:text-red-400 transition-colors w-full">
                    <LogOut className="mr-3 h-5 w-5" /> Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="flex items-center py-2 text-gray-700 hover:text-primary dark:text-gray-200 dark:hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                  <User className="mr-3 h-5 w-5" /> Member Area
                </Link>
              )}
            </nav>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;