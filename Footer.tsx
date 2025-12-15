import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
               <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">L</div>
               <span className="font-bold text-lg tracking-tight text-white">LeadMarket<span className="text-blue-500">Pro</span></span>
            </div>
            <p className="text-sm text-gray-400">
              Connecting professional service providers with high-quality, verified leads instantly.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">For Providers</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Browse Leads</li>
              <li className="hover:text-white cursor-pointer">Pricing</li>
              <li className="hover:text-white cursor-pointer">Success Stories</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Help Center</li>
              <li className="hover:text-white cursor-pointer">Terms of Service</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            </ul>
          </div>

          <div>
             <h4 className="text-white font-semibold mb-4">Contact</h4>
             <p className="text-sm text-gray-400">support@leadmarketpro.com</p>
             <p className="text-sm text-gray-400 mt-2">1-800-LEADS-NOW</p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} LeadMarket Pro. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
