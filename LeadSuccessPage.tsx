import React from 'react';
import { PurchaseRecord } from './types';
import * as Icons from './Icons';

export default function LeadSuccessPage({ record, onBack }: { record: PurchaseRecord, onBack: () => void }) {
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(record.generatedFormUrl)}`;
  
  const messageTemplate = `Hi ${record.leadSnapshot.clientName},

Thanks for your interest in ${record.leadSnapshot.title}. 

I'd love to help you with this. Could you please fill out this quick form so I have all the details before I arrive?

${record.generatedFormUrl}

Best,
${record.userId} (Your Service Provider)`;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 min-h-[60vh]">
      <div className="mb-6">
        <button onClick={onBack} className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1 mb-4">
           ← Back to Marketplace
        </button>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
            <Icons.Check />
          </div>
          <div>
            <h3 className="font-semibold text-green-800">Lead Purchased Successfully!</h3>
            <p className="text-sm text-green-700">Opportunity created in GHL (ID: {record.ghlOpportunityId})</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Client Details Card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Client Details</h3>
          <div className="space-y-4">
             <div>
               <label className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Client Name</label>
               <div className="text-lg font-medium">{record.leadSnapshot.clientName}</div>
             </div>
             <div>
               <label className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Phone Number</label>
               <div className="text-lg font-medium">{record.leadSnapshot.clientPhone}</div>
             </div>
             <div>
               <label className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Job Location</label>
               <div className="text-base">{record.leadSnapshot.location}</div>
             </div>
             <div>
               <label className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Description</label>
               <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-md mt-1">{record.leadSnapshot.description}</div>
             </div>
          </div>
        </div>

        {/* Action Items Card */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Icons.QrCode />
              Client Intake Form
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Share this QR code with the client. When they scan it, they will be taken to a form linked to your GHL subaccount.
            </p>
            <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg border border-gray-200">
              <img src={qrUrl} alt="Client Form QR" className="w-40 h-40 mix-blend-multiply" />
              <p className="text-xs text-gray-400 mt-2 text-center break-all px-4">{record.generatedFormUrl}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
             <h3 className="text-lg font-bold text-gray-900 mb-2">Message Template</h3>
             <p className="text-sm text-gray-500 mb-3">Copy and paste this message to send to the client.</p>
             <textarea 
               readOnly 
               className="w-full h-40 p-3 text-sm border border-gray-300 rounded-lg bg-gray-50 font-mono text-gray-700 resize-none focus:ring-0"
               value={messageTemplate}
             />
             <button 
               onClick={() => navigator.clipboard.writeText(messageTemplate)}
               className="mt-3 w-full bg-gray-800 hover:bg-gray-900 text-white text-sm font-medium py-2 rounded-lg transition-colors"
             >
               Copy to Clipboard
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
