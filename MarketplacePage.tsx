import React, { useState, useEffect } from 'react';
import { User, PurchaseRecord } from './types';
import { api } from './state';
import * as Icons from './Icons';

export default function MarketplacePage({ user, onPurchase }: { user: User, onPurchase: (r: PurchaseRecord) => void }) {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [purchasingId, setPurchasingId] = useState<string | null>(null);

  useEffect(() => {
    // Fetch leads appropriate for this user type
    api.getLeadsForUser(user).then(data => {
      setLeads(data);
      setLoading(false);
    });
  }, [user]);

  const handleBuy = async (leadId: string) => {
    setPurchasingId(leadId);
    try {
      const record = await api.purchaseLead(user, leadId);
      onPurchase(record);
    } catch (err: any) {
      alert(err.message || "Failed to purchase");
      setPurchasingId(null);
    }
  };

  if (loading) return <div className="p-20 text-center text-gray-500">Loading marketplace opportunities...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[60vh]">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Available Leads</h2>
        <p className="text-gray-500 mt-1">Fresh opportunities matching your <strong>{user.serviceTypes.join(', ')}</strong> profile.</p>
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
                <div className="text-sm font-medium text-gray-900">$25.00 <span className="text-xs text-gray-500 font-normal">/ lead</span></div>
                <button 
                  onClick={() => handleBuy(lead.id)}
                  disabled={purchasingId === lead.id}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors disabled:opacity-50"
                >
                  {purchasingId === lead.id ? 'Processing...' : 'Unlock Lead'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
