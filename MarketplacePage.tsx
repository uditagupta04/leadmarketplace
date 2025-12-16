import React, { useState, useEffect } from 'react';
import { User, PurchaseRecord } from './types';
import { api } from './state';
import * as Icons from './Icons';

export default function MarketplacePage({ user, onPurchase }: { user: User, onPurchase: (r: PurchaseRecord, newCredits: number) => void }) {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // State for Confirmation Modal
  const [leadToConfirm, setLeadToConfirm] = useState<any | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Fetch leads appropriate for this user type
    api.getLeadsForUser(user).then(data => {
      setLeads(data);
      setLoading(false);
    });
  }, [user]);

  const initiatePurchase = (lead: any) => {
    if (user.credits < 2) {
      alert("Insufficient credits! You need 2 credits to purchase a lead.");
      return;
    }
    setLeadToConfirm(lead);
  };

  const confirmPurchase = async () => {
    if (!leadToConfirm) return;

    setIsProcessing(true);
    try {
      // API now returns { record, updatedCredits }
      const { record, updatedCredits } = await api.purchaseLead(user, leadToConfirm.id);
      setLeadToConfirm(null); // Close modal
      onPurchase(record, updatedCredits);
    } catch (err: any) {
      alert(err.message || "Failed to purchase");
      setIsProcessing(false); // Only stop processing on error (success unmounts/redirects)
      setLeadToConfirm(null);
    }
  };

  if (loading) return <div className="p-20 text-center text-gray-500">Loading marketplace opportunities...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[60vh] relative">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Available Leads</h2>
          <p className="text-gray-500 mt-1">Fresh opportunities matching your <strong>{user.serviceTypes.join(', ')}</strong> profile.</p>
        </div>
        <div className="hidden md:block text-right">
           <span className="text-sm text-gray-500">Your Balance</span>
           <div className="text-2xl font-bold text-blue-600">{user.credits} Credits</div>
        </div>
      </div>

      {leads.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 text-lg">No new leads available for your category right now.</p>
          <p className="text-gray-400 text-sm">Check back later!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leads.map(lead => (
            <div key={lead.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden group">
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    New Lead
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(lead.postedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">{lead.title}</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">{lead.description}</p>
                
                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Icons.MapPin />
                    <span>{lead.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icons.DollarSign />
                    <span>Est. Budget: <span className="font-semibold text-gray-900">{lead.budget}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icons.Briefcase />
                    <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                      {lead.category.join(', ')}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                <div className="text-sm font-medium text-gray-900 flex items-center gap-1">
                   2 Credits <span className="text-xs text-gray-500 font-normal">/ lead</span>
                </div>
                <button 
                  onClick={() => initiatePurchase(lead)}
                  disabled={user.credits < 2}
                  className={`
                    text-sm font-semibold py-2 px-4 rounded-lg transition-colors
                    ${user.credits < 2 
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }
                  `}
                >
                  {user.credits < 2 ? 'Low Credits' : 'Unlock Lead'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Confirmation Modal */}
      {leadToConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all scale-100">
            <div className="p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
                <Icons.DollarSign />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Confirm Purchase</h3>
              <p className="text-gray-600 mb-6">
                You are about to unlock details for <strong>{leadToConfirm.title}</strong>. 
                <br/><br/>
                This will deduct <span className="font-bold text-red-600">2 Credits</span> from your balance.
              </p>
              <div className="flex gap-3 justify-end">
                <button 
                  onClick={() => setLeadToConfirm(null)} 
                  disabled={isProcessing}
                  className="px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmPurchase}
                  disabled={isProcessing} 
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md flex items-center gap-2 disabled:opacity-70"
                >
                  {isProcessing && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
                  Confirm Purchase
                </button>
              </div>
            </div>
            <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 text-xs text-gray-500 flex justify-between items-center">
               <span>Remaining after purchase:</span>
               <span className="font-bold text-gray-900">{user.credits - 2} Credits</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
