import { supabase } from '@/lib/supabaseClient';

export const augmentUserWithProfile = async (supabaseClient, authUser) => {
  if (!authUser) return null;

  try {
    const { data: profile, error: profileError } = await supabaseClient
      .from('profiles')
      .select('role, full_name, avatar_url')
      .eq('id', authUser.id)
      .single();

    if (profileError) {
      // If profile doesn't exist yet (race condition during signup), return basic user
      if (profileError.code === 'PGRST116') {
        console.log('Profile not found yet for user:', authUser.id);
        return {
          ...authUser,
          profileData: { 
            full_name: authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'Utilisateur', 
            avatar_url: authUser.user_metadata?.avatar_url || null 
          },
          isAdmin: false,
        };
      }
      
      console.warn('Error fetching profile:', profileError.message);
      return {
        ...authUser,
        profileData: { 
          full_name: authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'Utilisateur', 
          avatar_url: authUser.user_metadata?.avatar_url || null 
        },
        isAdmin: false,
      };
    }
    
    return {
      ...authUser,
      profileData: {
        full_name: profile?.full_name || authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'Utilisateur',
        avatar_url: profile?.avatar_url || authUser.user_metadata?.avatar_url || null,
      },
      isAdmin: profile?.role === 'admin',
    };
  } catch (error) {
    console.error("Error in augmentUserWithProfile:", error);
    return {
      ...authUser,
      profileData: { 
        full_name: authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'Utilisateur', 
        avatar_url: authUser.user_metadata?.avatar_url || null 
      },
      isAdmin: false,
    };
  }
};

export const handleRegistration = async (supabaseClient, name, email, password, setLoading, toast) => {
  if (setLoading) setLoading(true);
  try {
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
        emailRedirectTo: `${window.location.origin}/login`
      }
    });

    if (error) {
      // Handle specific Supabase errors
      if (error.message.includes('captcha')) {
        throw new Error('Erreur de vérification de sécurité. Veuillez réessayer.');
      }
      throw error;
    }
    
    // Check if user was created successfully
    if (data.user) {
      // Check if email confirmation is required
      const requiresConfirmation = !data.session && data.user.identities && data.user.identities.length > 0;
      
      if (requiresConfirmation) {
        if (toast) toast({
          title: 'Inscription en attente',
          description: 'Veuillez vérifier votre email pour confirmer votre compte.',
          duration: 9000,
        });
        return { success: true, user: data.user, requiresConfirmation: true };
      } else if (data.session) {
        if (toast) toast({
          title: 'Inscription réussie!',
          description: 'Vous êtes maintenant connecté.',
        });
        return { success: true, user: data.user, requiresConfirmation: false };
      }
    }
    
    // Fallback for unexpected response
    if (toast) toast({
      title: 'Erreur d\'inscription',
      description: "Réponse inattendue du serveur d'authentification.",
      variant: 'destructive',
    });
    return { success: false, error: { message: "Réponse inattendue du serveur d'authentification."} };

  } catch (error) {
    console.error("Registration error:", error);
    if (toast) toast({
      title: 'Erreur d\'inscription',
      description: error.message || 'Une erreur est survenue lors de l\'inscription.',
      variant: 'destructive',
    });
    return { success: false, error };
  } finally {
    if (setLoading) setLoading(false);
  }
};

export const handleLogin = async (supabaseClient, email, password, toast) => {
  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      // Handle specific error cases
      if (error.message.includes('Invalid login credentials')) {
        throw new Error('Email ou mot de passe incorrect.');
      }
      if (error.message.includes('Email not confirmed')) {
        throw new Error('Veuillez confirmer votre email avant de vous connecter.');
      }
      throw error;
    }
    
    if (toast) toast({
      title: 'Connexion réussie',
      description: 'Vous êtes maintenant connecté.',
    });
    return { success: true, user: data.user };
  } catch (error) {
    console.error("Login error:", error);
    if (toast) toast({
      title: 'Erreur de connexion',
      description: error.message || 'Email ou mot de passe incorrect.',
      variant: 'destructive',
    });
    return { success: false, error };
  }
};

export const handleLogout = async (supabaseClient, toast) => {
  const { error } = await supabaseClient.auth.signOut();
  if (error) {
    if (toast) toast({
      title: 'Erreur de déconnexion',
      description: error.message,
      variant: 'destructive',
    });
    return { success: false, error };
  } else {
    if (toast) toast({
      title: 'Déconnexion réussie',
      description: 'Vous avez été déconnecté avec succès.',
    });
    return { success: true };
  }
};

export const handleProfileUpdate = async (supabaseClient, currentUser, userData, setLoading, toast) => {
  if (!currentUser) {
    if (toast) toast({ title: 'Erreur', description: 'Utilisateur non connecté.', variant: 'destructive' });
    return { success: false, error: { message: 'Utilisateur non connecté' } };
  }
  if (setLoading) setLoading(true);

  try {
    let authUserAfterUpdate = currentUser;

    // Handle auth updates (e.g., email, password)
    if (userData.authUpdates && Object.keys(userData.authUpdates).length > 0) {
      const { data: updatedAuthData, error: authUpdateError } = await supabaseClient.auth.updateUser(userData.authUpdates);
      if (authUpdateError) throw authUpdateError;
      authUserAfterUpdate = updatedAuthData.user;
    }

    // Handle profile table updates
    if (userData.profileUpdates && Object.keys(userData.profileUpdates).length > 0) {
      const { error: profileUpdateError } = await supabaseClient
        .from('profiles')
        .update({ ...userData.profileUpdates, updated_at: new Date().toISOString() })
        .eq('id', currentUser.id);
      if (profileUpdateError) throw profileUpdateError;
    }
    
    if (toast) toast({
      title: 'Profil mis à jour',
      description: 'Vos informations ont été mises à jour avec succès.',
    });
    
    return { success: true, user: authUserAfterUpdate }; 
  } catch (error) {
    console.error("Profile update error:", error);
    if (toast) toast({
      title: 'Erreur de mise à jour',
      description: error.message || 'Une erreur est survenue lors de la mise à jour du profil.',
      variant: 'destructive',
    });
    return { success: false, error };
  } finally {
    if (setLoading) setLoading(false);
  }
};