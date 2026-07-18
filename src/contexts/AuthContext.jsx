import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { 
  augmentUserWithProfile,
  handleRegistration,
  handleLogin,
  handleLogout,
  handleProfileUpdate
} from '@/lib/authUtils';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const { toast } = useToast();

  const updateUserProfileAndAdminStatus = useCallback(async (authUser) => {
    setLoading(true);
    if (!authUser) {
      setUser(null);
      setIsAdmin(false);
      setLoading(false);
      return;
    }
    
    try {
      const augmentedUser = await augmentUserWithProfile(supabase, authUser);
      setUser(augmentedUser);
      setIsAdmin(augmentedUser?.isAdmin || false);
    } catch (error) {
      console.error("Error updating user profile:", error);
      setUser(authUser);
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    const initializeSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) {
          console.error("Error in getSession:", error.message);
        }
        if (mounted) {
          await updateUserProfileAndAdminStatus(session?.user || null);
        }
      } catch (error) {
        console.error("Session initialization error:", error);
        if (mounted) {
          setLoading(false);
        }
      }
    };

    initializeSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state changed:', event);
        if (mounted) {
          await updateUserProfileAndAdminStatus(session?.user || null);
        }
      }
    );

    return () => {
      mounted = false;
      authListener?.subscription.unsubscribe();
    };
  }, [updateUserProfileAndAdminStatus]);

  const register = async (name, email, password) => {
    const result = await handleRegistration(supabase, name, email, password, setLoading, toast);
    return result;
  };

  const login = async (email, password) => {
    setLoading(true);
    const result = await handleLogin(supabase, email, password, toast);
    if (!result.success) {
      setLoading(false);
    }
    return result;
  };

  const logout = async () => {
    setLoading(true);
    const result = await handleLogout(supabase, toast);
    setUser(null);
    setIsAdmin(false);
    setLoading(false);
    return result;
  };

  const updateProfile = async (userData) => {
    setLoading(true);
    const result = await handleProfileUpdate(supabase, user, userData, setLoading, toast);
    if (result.success && result.user) {
      await updateUserProfileAndAdminStatus(result.user); 
    } else if (!result.success) {
      setLoading(false);
    }
    return result;
  };
  
  const value = {
    user,
    loading,
    isAdmin,
    register,
    login,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};