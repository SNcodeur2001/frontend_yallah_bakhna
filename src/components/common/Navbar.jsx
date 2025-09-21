import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, User, Sparkles } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/20 shadow-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-secondary-900">Yallah Bakhna</h1>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {/* User Info */}
            <div className="flex items-center space-x-3 bg-white/20 rounded-xl px-4 py-2 backdrop-blur-sm border border-white/30">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center shadow-inner">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-white">
                  {user?.prenom} {user?.nom}
                </p>
                <p className="text-xs text-white/80">Connecté</p>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={logout}
              className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white hover:text-white rounded-xl transition-all duration-200 border border-white/30 hover:border-white/40 backdrop-blur-sm"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">Déconnexion</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle animated border */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary-300/30 to-transparent"></div>
    </nav>
  );
};

export default Navbar;