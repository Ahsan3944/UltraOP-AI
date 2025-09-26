import React, { useState, useRef, useEffect } from 'react';
import { User } from '../types';
import { useAuth } from '../hooks/useAuth';
import ConfirmationDialog from './ConfirmationDialog';

interface UserMenuProps {
  user: User;
}

const UserMenu: React.FC<UserMenuProps> = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isConfirmingLogout, setIsConfirmingLogout] = useState(false);
  const { logout } = useAuth();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogoutClick = () => {
    setIsOpen(false); // Close the dropdown menu
    setIsConfirmingLogout(true); // Open the confirmation dialog
  };

  const handleConfirmLogout = () => {
    setIsConfirmingLogout(false);
    logout();
  };

  return (
    <>
      <div className="relative" ref={menuRef}>
        <button onClick={() => setIsOpen(!isOpen)} className="flex items-center space-x-2">
          <img src={user.pictureUrl} alt={user.displayName} className="w-8 h-8 rounded-full" />
          <span className="text-white font-semibold hidden sm:inline">{user.displayName}</span>
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg py-1 z-20 border border-gray-700 animate-fade-in-fast">
            <button
              onClick={handleLogoutClick}
              className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700 transition-colors duration-150"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>

      <ConfirmationDialog
        isOpen={isConfirmingLogout}
        onClose={() => setIsConfirmingLogout(false)}
        onConfirm={handleConfirmLogout}
        title="Confirm Sign Out"
        message="Are you sure you want to sign out?"
        confirmText="Sign Out"
        confirmButtonClass="bg-red-600 hover:bg-red-700 focus:ring-red-500"
      />
    </>
  );
};

export default UserMenu;