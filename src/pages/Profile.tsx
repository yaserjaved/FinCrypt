import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Wallet, 
  Shield, 
  Bell, 
  ExternalLink, 
  Save,
  X 
} from 'lucide-react';
import { mockUsers, mockWallets } from '../lib/mockData';
import { formatAddress, getNetworkLabel, getWalletTypeLabel } from '../lib/utils';
import toast from 'react-hot-toast';

const Profile: React.FC = () => {
  const user = mockUsers[0];
  const wallets = mockWallets;
  
  const [activeTab, setActiveTab] = useState('profile');
  const [profileForm, setProfileForm] = useState({
    name: user.name,
    email: user.email,
  });
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [saving, setSaving] = useState(false);
  
  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
    { id: 'wallets', label: 'Wallets', icon: <Wallet className="w-5 h-5" /> },
    { id: 'security', label: 'Security', icon: <Shield className="w-5 h-5" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
  ];
  
  const handleTabChange = (id: string) => {
    setActiveTab(id);
    setIsEditing(false);
    setErrors({});
  };
  
  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileForm({ ...profileForm, [name]: value });
  };
  
  const validateProfile = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!profileForm.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!profileForm.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(profileForm.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const validatePasswordChange = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    
    if (!newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters';
    }
    
    if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateProfile()) {
      return;
    }
    
    setSaving(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Profile updated successfully');
      setIsEditing(false);
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };
  
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validatePasswordChange()) {
      return;
    }
    
    setSaving(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      toast.error('Failed to change password');
    } finally {
      setSaving(false);
    }
  };
  
  const disconnectWallet = async (walletId: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast.success('Wallet disconnected successfully');
    } catch (error) {
      toast.error('Failed to disconnect wallet');
    }
  };
  
  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6">
              Profile Information
            </h2>
            
            <form onSubmit={handleSaveProfile}>
              <div className="space-y-6">
                {/* Avatar */}
                <div className="flex items-center">
                  <div className="w-20 h-20 rounded-full bg-gray-200 dark:bg-secondary-700 flex items-center justify-center text-2xl font-bold text-secondary-500 dark:text-gray-400">
                    {user.name.charAt(0)}
                  </div>
                  {isEditing && (
                    <button
                      type="button"
                      className="ml-4 btn btn-secondary text-sm"
                    >
                      Change Avatar
                    </button>
                  )}
                </div>
                
                {/* Name */}
                <div>
                  <label htmlFor="name" className="label">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={profileForm.name}
                    onChange={handleProfileChange}
                    disabled={!isEditing}
                    className="input"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-error-500">{errors.name}</p>
                  )}
                </div>
                
                {/* Email */}
                <div>
                  <label htmlFor="email" className="label">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={profileForm.email}
                    onChange={handleProfileChange}
                    disabled={!isEditing}
                    className="input"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-error-500">{errors.email}</p>
                  )}
                </div>
                
                {/* Joined Date */}
                <div>
                  <label className="label">
                    Joined Date
                  </label>
                  <input
                    type="text"
                    value={new Date(user.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                    disabled
                    className="input bg-gray-50 dark:bg-secondary-700"
                  />
                </div>
                
                {/* Action Buttons */}
                <div className="flex justify-end space-x-3">
                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="btn btn-secondary flex items-center"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={saving}
                        className="btn btn-primary flex items-center"
                      >
                        {saving ? (
                          <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        ) : (
                          <Save className="w-4 h-4 mr-2" />
                        )}
                        Save Changes
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="btn btn-primary"
                    >
                      Edit Profile
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        );
        
      case 'wallets':
        return (
          <div>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6">
              Connected Wallets
            </h2>
            
            <div className="space-y-4 mb-8">
              {wallets.map((wallet) => (
                <div key={wallet.id} className="card p-5 flex justify-between items-center">
                  <div>
                    <div className="flex items-center mb-1">
                      <span className="font-medium text-secondary-900 dark:text-white mr-2">
                        {getWalletTypeLabel(wallet.type)} Wallet
                      </span>
                      <span className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full">
                        {getNetworkLabel(wallet.network)}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-secondary-500 dark:text-gray-400">
                      <span className="font-mono mr-2">{formatAddress(wallet.address)}</span>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(wallet.address);
                          toast.success('Address copied to clipboard');
                        }}
                        className="text-secondary-400 hover:text-primary-600 dark:text-gray-500 dark:hover:text-primary-400"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <a 
                      href={
                        wallet.type === 'ethereum'
                          ? `https://sepolia.etherscan.io/address/${wallet.address}`
                          : `https://explorer.solana.com/address/${wallet.address}?cluster=devnet`
                      } 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-secondary-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                    <button
                      onClick={() => disconnectWallet(wallet.id)}
                      className="btn btn-secondary text-sm"
                    >
                      Disconnect
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div>
              <button className="btn btn-primary">
                Connect New Wallet
              </button>
            </div>
          </div>
        );
        
      case 'security':
        return (
          <div>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6">
              Security Settings
            </h2>
            
            <section className="mb-8">
              <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-4">
                Change Password
              </h3>
              
              <form onSubmit={handleChangePassword} className="space-y-6">
                <div>
                  <label htmlFor="currentPassword" className="label">
                    Current Password
                  </label>
                  <input
                    id="currentPassword"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="input"
                    placeholder="••••••••"
                  />
                  {errors.currentPassword && (
                    <p className="mt-1 text-sm text-error-500">{errors.currentPassword}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="newPassword" className="label">
                    New Password
                  </label>
                  <input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="input"
                    placeholder="••••••••"
                  />
                  {errors.newPassword && (
                    <p className="mt-1 text-sm text-error-500">{errors.newPassword}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="confirmPassword" className="label">
                    Confirm New Password
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="input"
                    placeholder="••••••••"
                  />
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-error-500">{errors.confirmPassword}</p>
                  )}
                </div>
                
                <div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn btn-primary"
                  >
                    {saving ? (
                      <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : 'Change Password'}
                  </button>
                </div>
              </form>
            </section>
            
            <section>
              <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-4">
                Two-Factor Authentication (2FA)
              </h3>
              
              <div className="card p-6">
                <div className="flex items-start mb-4">
                  <div className="mt-1">
                    <Shield className="w-6 h-6 text-secondary-400 dark:text-gray-500" />
                  </div>
                  <div className="ml-4">
                    <h4 className="font-medium text-secondary-900 dark:text-white">
                      Enhance Your Account Security
                    </h4>
                    <p className="text-sm text-secondary-600 dark:text-gray-400 mt-1">
                      Two-factor authentication adds an extra layer of security to your account by requiring more than just a password to sign in.
                    </p>
                  </div>
                </div>
                
                <button className="btn btn-primary">
                  Enable 2FA
                </button>
              </div>
            </section>
          </div>
        );
        
      case 'notifications':
        return (
          <div>
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6">
              Notification Settings
            </h2>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 border border-gray-200 dark:border-secondary-700 rounded-lg">
                <div>
                  <h3 className="font-medium text-secondary-900 dark:text-white">
                    Transaction Alerts
                  </h3>
                  <p className="text-sm text-secondary-600 dark:text-gray-400 mt-1">
                    Receive notifications when you send or receive payments
                  </p>
                </div>
                <div className="w-12 h-6 bg-primary-600 rounded-full relative flex items-center px-1">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-1"></div>
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 border border-gray-200 dark:border-secondary-700 rounded-lg">
                <div>
                  <h3 className="font-medium text-secondary-900 dark:text-white">
                    Fraud Detection
                  </h3>
                  <p className="text-sm text-secondary-600 dark:text-gray-400 mt-1">
                    Get notified when our AI detects suspicious activity
                  </p>
                </div>
                <div className="w-12 h-6 bg-primary-600 rounded-full relative flex items-center px-1">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-1"></div>
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 border border-gray-200 dark:border-secondary-700 rounded-lg">
                <div>
                  <h3 className="font-medium text-secondary-900 dark:text-white">
                    Market Updates
                  </h3>
                  <p className="text-sm text-secondary-600 dark:text-gray-400 mt-1">
                    Receive notifications about significant market changes
                  </p>
                </div>
                <div className="w-12 h-6 bg-gray-300 dark:bg-secondary-700 rounded-full relative flex items-center px-1">
                  <div className="w-4 h-4 bg-white rounded-full absolute left-1"></div>
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 border border-gray-200 dark:border-secondary-700 rounded-lg">
                <div>
                  <h3 className="font-medium text-secondary-900 dark:text-white">
                    Email Notifications
                  </h3>
                  <p className="text-sm text-secondary-600 dark:text-gray-400 mt-1">
                    Receive email notifications in addition to in-app alerts
                  </p>
                </div>
                <div className="w-12 h-6 bg-primary-600 rounded-full relative flex items-center px-1">
                  <div className="w-4 h-4 bg-white rounded-full absolute right-1"></div>
                </div>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <div className="bg-gray-50 dark:bg-secondary-900 min-h-[calc(100vh-64px)]">
      <div className="container-custom py-8">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">
          Account Settings
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Tab navigation */}
          <div className="md:col-span-1">
            <nav className="card overflow-hidden">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`w-full flex items-center p-4 text-left ${
                    activeTab === tab.id
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 font-medium'
                      : 'text-secondary-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-secondary-800'
                  }`}
                >
                  <span className="mr-3">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          
          {/* Tab content */}
          <div className="md:col-span-3">
            <div className="card p-6">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;