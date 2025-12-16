import React, { useState } from 'react';
import { User, ViewState, PurchaseRecord } from './types';
import Header from './Header';
import Footer from './Footer';

// Page Imports
import HomePage from './HomePage';
import LoginPage from './LoginPage';
import MarketplacePage from './MarketplacePage';
import MyLeadsPage from './MyLeadsPage';
import LeadSuccessPage from './LeadSuccessPage';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<ViewState>('HOME'); // Default to Home
  const [lastPurchase, setLastPurchase] = useState<PurchaseRecord | null>(null);

  // Navigation Logic
  const handleLogin = (u: User) => {
    setUser(u);
    setView('MARKETPLACE');
  };

  const handleLogout = () => {
    setUser(null);
    setView('HOME');
    setLastPurchase(null);
  };

  // Updated to accept new credit balance from backend
  const handlePurchaseSuccess = (record: PurchaseRecord, newCredits: number) => {
    setLastPurchase(record);
    if (user) {
      setUser({ ...user, credits: newCredits });
    }
    setView('LEAD_SUCCESS');
  };

  // Layout Structure
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-slate-800">
      
      {/* Global Header */}
      <Header 
        user={user} 
        currentView={view} 
        onNavigate={setView} 
        onLogout={handleLogout} 
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {view === 'HOME' && (
           <HomePage onNavigate={setView} />
        )}

        {view === 'LOGIN' && (
           <LoginPage onLogin={handleLogin} />
        )}
        
        {/* Protected Routes */}
        {user && view === 'MARKETPLACE' && (
          <MarketplacePage user={user} onPurchase={handlePurchaseSuccess} />
        )}
        
        {user && view === 'MY_LEADS' && (
          <MyLeadsPage user={user} onViewDetails={(record) => {
             setLastPurchase(record);
             setView('LEAD_SUCCESS');
          }}/>
        )}
        
        {user && view === 'LEAD_SUCCESS' && lastPurchase && (
          <LeadSuccessPage record={lastPurchase} onBack={() => setView('MARKETPLACE')} />
        )}

      </main>

      {/* Global Footer */}
      <Footer />

    </div>
  );
}
