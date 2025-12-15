import React, { useState, useEffect } from 'react';
import { User, PurchaseRecord } from './types';
import { api } from './state';

export default function MyLeadsPage({ user, onViewDetails }: { user: User, onViewDetails: (r: PurchaseRecord) => void }) {
  const [purchases, setPurchases] = useState<PurchaseRecord[]>([]);

  useEffect(() => {
    api.getMyPurchases(user.id).then(setPurchases);
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[60vh]">
       <h2 className="text-2xl font-bold text-gray-900 mb-6">My Purchased Leads</h2>
       <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
         {purchases.length === 0 ? (
           <div className="p-8 text-center text-gray-500">You haven't purchased any leads yet.</div>
         ) : (
           <ul className="divide-y divide-gray-200">
             {purchases.map(record => (
               <li key={record.id} className="p-6 hover:bg-gray-50 transition-colors flex items-center justify-between">
                 <div>
                    <h3 className="text-lg font-semibold text-gray-900">{record.leadSnapshot.title}</h3>
                    <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                      <span>Client: {record.leadSnapshot.clientName}</span>
                      <span>•</span>
                      <span>Purchased: {new Date(record.purchasedAt).toLocaleDateString()}</span>
                    </div>
                 </div>
                 <button 
                   onClick={() => onViewDetails(record)}
                   className="px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-white hover:border-gray-400 transition-all text-sm"
                 >
                   View QR & Details
                 </button>
               </li>
             ))}
           </ul>
         )}
       </div>
    </div>
  )
}
