import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';

const ProfileSettings = () => {
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    postalCode: user?.postalCode || '',
    country: user?.country || ''
  });
  const [isUpdating, setIsUpdating] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    try {
      const result = await updateProfile(profileData);
      if (result.success) {
        toast({
          title: 'Profil mis à jour',
          description: 'Vos informations ont été mises à jour avec succès.',
        });
      } else {
        toast({
          title: 'Erreur',
          description: result.error?.message || 'Une erreur est survenue lors de la mise à jour du profil.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la mise à jour du profil.',
        variant: 'destructive',
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-6">Informations personnelles</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <Label htmlFor="name">Nom complet</Label>
            <Input id="name" name="name" value={profileData.name} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" value={profileData.email} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="phone">Téléphone</Label>
            <Input id="phone" name="phone" value={profileData.phone} onChange={handleChange} />
          </div>
        </div>
        <h3 className="text-lg font-medium mb-4">Adresse de livraison</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="md:col-span-2">
            <Label htmlFor="address">Adresse</Label>
            <Input id="address" name="address" value={profileData.address} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="city">Ville</Label>
            <Input id="city" name="city" value={profileData.city} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="postalCode">Code postal</Label>
            <Input id="postalCode" name="postalCode" value={profileData.postalCode} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="country">Pays</Label>
            <Input id="country" name="country" value={profileData.country} onChange={handleChange} />
          </div>
        </div>
        <Button type="submit" disabled={isUpdating}>
          {isUpdating ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Mise à jour...
            </span>
          ) : (
            'Enregistrer les modifications'
          )}
        </Button>
      </form>
    </div>
  );
};

export default ProfileSettings;