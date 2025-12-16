import React from 'react';
import { User, ViewState } from './types';
import * as Icons from './Icons';

interface HeaderProps {
  user: User | null;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  onLogout: () => void;
}

export default function Header({ user, currentView, onNavigate, onLogout }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo Area */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate(user ? 'MARKETPLACE' : 'HOME')}>
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">L</div>
          <span className="font-bold text-xl tracking-tight text-gray-900">LeadMarket<span className="text-blue-600">Pro</span></span>
        </div>
        
        {/* Navigation - Only visible if logged in */}
        {user && (
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => onNavigate('MARKETPLACE')}
              className={`text-sm font-medium transition-colors ${currentView === 'MARKETPLACE' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Marketplace
            </button>
            <button 
              onClick={() => onNavigate('MY_LEADS')}
              className={`text-sm font-medium transition-colors ${currentView === 'MY_LEADS' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'}`}
            >
              My Purchases
            </button>
          </nav>
        )}

        {/* User Actions */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <div className="text-right hidden sm:block">
                <div className="flex items-center justify-end gap-2 mb-0.5">
                   <div className="text-sm font-semibold text-gray-900">{user.name}</div>
                   <div className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-bold border border-blue-200">
                     {user.credits} Credits
                   </div>
                </div>
                <div className="text-xs text-gray-500 flex items-center justify-end gap-1">
                  <span className="max-w-[150px] truncate">{user.serviceTypes.join(', ')}</span>
                </div>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                title="Sign out"
              >
                <Icons.LogOut />
              </button>
            </>
          ) : (
            currentView === 'HOME' && (
              <button 
                onClick={() => onNavigate('LOGIN')}
                className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
              >
                Sign In
              </button>
            )
          )}
        </div>
      </div>
    </header>
  );
}
