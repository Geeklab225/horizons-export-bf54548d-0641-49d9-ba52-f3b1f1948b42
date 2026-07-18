import React, {useState} from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const SecuritySettings = () => {
  const { toast } = useToast();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      toast({ title: "Erreur", description: "Les nouveaux mots de passe ne correspondent pas.", variant: "destructive"});
      return;
    }
    if (newPassword.length < 6) {
      toast({ title: "Erreur", description: "Le nouveau mot de passe doit comporter au moins 6 caractères.", variant: "destructive"});
      return;
    }
    setIsUpdatingPassword(true);
    // Simulate API call for password change
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsUpdatingPassword(false);
    toast({ title: "Succès", description: "Mot de passe mis à jour."});
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
  };


  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-6">Sécurité du compte</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-4">Changer le mot de passe</h3>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <Label htmlFor="currentPassword">Mot de passe actuel</Label>
              <Input id="currentPassword" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required/>
            </div>
            <div>
              <Label htmlFor="newPassword">Nouveau mot de passe</Label>
              <Input id="newPassword" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required/>
            </div>
            <div>
              <Label htmlFor="confirmNewPassword">Confirmer le nouveau mot de passe</Label>
              <Input id="confirmNewPassword" type="password" value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} required/>
            </div>
            <Button type="submit" disabled={isUpdatingPassword}>
              {isUpdatingPassword ? "Mise à jour..." : "Mettre à jour le mot de passe"}
            </Button>
          </form>
        </div>
        <div className="border-t dark:border-gray-700 pt-6">
          <h3 className="text-lg font-medium mb-4">Authentification à deux facteurs (2FA)</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
            Ajoutez une couche de sécurité supplémentaire à votre compte.
          </p>
          <Button variant="outline" disabled>Activer 2FA (Bientôt disponible)</Button>
        </div>
        <div className="border-t dark:border-gray-700 pt-6">
          <h3 className="text-lg font-medium mb-4">Sessions actives</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-md">
              <div>
                <div className="font-medium">Cet appareil (Chrome sur Windows)</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Dernière activité : Aujourd'hui à {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              <Button variant="outline" size="sm" disabled>
                Session actuelle
              </Button>
            </div>
             {/* Add more sessions here if applicable */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;