import React from 'react';
import AIIcon from './icons/AIIcon';
import UserMenu from './UserMenu';
import { useAuth } from '../hooks/useAuth';

const Header: React.FC = () => {
  const { isAuthenticated, user, isLoading } = useAuth();

  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-800">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <AIIcon className="h-8 w-8 text-indigo-500"/>
            <a href="/" className="text-2xl font-bold text-white">UltraOP AI</a>
          </div>
          <div className="flex items-center">
            {isLoading ? (
              <div className="w-8 h-8 bg-gray-700 rounded-full animate-pulse"></div>
            ) : isAuthenticated && user ? (
              <UserMenu user={user} />
            ) : (
              <a 
                href="/auth/google" 
                className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Sign In with Google
              </a>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;