import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { User, Heart, CreditCard, LogOut, Settings, Lock } from 'lucide-react';

import ProfileSettings from '@/components/account/ProfileSettings';
import ContributionHistory from '@/components/account/ContributionHistory';
import PaymentMethods from '@/components/account/PaymentMethods';
import SecuritySettings from '@/components/account/SecuritySettings';

const AccountSidebar = ({ activeTab, setActiveTab, handleLogout }) => {
  const { user } = useAuth();
  
  const navItems = [
    { id: "profile", label: "Profile", icon: User },
    { id: "contributions", label: "Contributions", icon: Heart },
    { id: "payment", label: "Payments", icon: CreditCard },
    { id: "security", label: "Security", icon: Lock },
    { id: "preferences", label: "Preferences", icon: Settings },
  ];

  return (
    <div className="lg:col-span-1">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 sticky top-24">
        <div className="flex items-center mb-6">
           <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mr-4">
            <img  alt={user?.name || "User Avatar"} className="w-12 h-12 rounded-full object-cover" src="https://images.unsplash.com/photo-1697256200022-f61abccad430" />
          </div>
          <div>
            <h2 className="font-semibold text-lg">{user?.name}</h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{user?.email}</p>
          </div>
        </div>
        <div className="space-y-1">
          {navItems.map(item => (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.label}
            </Button>
          ))}
          <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950" onClick={handleLogout}>
            <LogOut className="mr-3 h-5 w-5" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};

const AccountPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'profile';

  const setActiveTab = (tabId) => {
    setSearchParams({ tab: tabId });
  };
  
  if (!user) {
    navigate('/login', { state: { from: { pathname: '/account' } } });
    return null;
  }
  
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabContents = {
    profile: <ProfileSettings />,
    contributions: <ContributionHistory />,
    payment: <PaymentMethods />,
    security: <SecuritySettings />,
    preferences: (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-6">Account Preferences</h2>
        <p>Preference options will be available soon.</p>
      </div>
    ),
  };

  return (
    <div className="container mx-auto px-4 py-8 min-h-[calc(100vh-200px)]">
      <motion.h1 
        initial={{opacity:0, y:-20}} animate={{opacity:1, y:0}}
        className="text-3xl md:text-4xl font-bold mb-10 text-gray-800 dark:text-white"
      >
        My Personal Area
      </motion.h1>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <AccountSidebar activeTab={activeTab} setActiveTab={setActiveTab} handleLogout={handleLogout} />
        <div className="lg:col-span-3">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="hidden"> {/* Visually hide TabsList as sidebar handles navigation */}
              {Object.keys(tabContents).map(tabId => <TabsTrigger key={tabId} value={tabId}>{tabId}</TabsTrigger>)}
            </TabsList>
            {Object.entries(tabContents).map(([tabId, content]) => (
              <TabsContent key={tabId} value={tabId}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {content}
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;