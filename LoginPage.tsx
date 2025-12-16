import React, { useState } from 'react';
import { User, ServiceType } from './types';
import { api } from './state';
import * as Icons from './Icons';

export default function LoginPage({ onLogin }: { onLogin: (u: User) => void }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceTypes: [] as ServiceType[] // Changed to array
  });

  const toggleServiceType = (type: ServiceType) => {
    setFormData(prev => {
      if (prev.serviceTypes.includes(type)) {
        return { ...prev, serviceTypes: prev.serviceTypes.filter(t => t !== type) };
      } else {
        return { ...prev, serviceTypes: [...prev.serviceTypes, type] };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.serviceTypes.length === 0) {
      alert("Please select at least one service category.");
      return;
    }
    setLoading(true);
    try {
      // Simulate backend call
      const user = await api.login(formData.email, formData.name, formData.serviceTypes);
      onLogin(user);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">L</div>
          <h1 className="text-2xl font-bold text-gray-900">Sign in to Dashboard</h1>
          <p className="text-gray-500 mt-2">Connect with clients needing your skills.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input 
              required
              type="text" 
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="e.g. John Doe"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business Email</label>
            <input 
              required
              type="email" 
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="john@plumbing.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Service Categories</label>
            <p className="text-xs text-gray-500 mb-3">Select all that apply to your business.</p>
            <div className="space-y-2">
              {Object.values(ServiceType).map((type) => {
                const isSelected = formData.serviceTypes.includes(type);
                return (
                  <div 
                    key={type}
                    onClick={() => toggleServiceType(type)}
                    className={`
                      cursor-pointer w-full px-4 py-3 rounded-lg border flex items-center justify-between transition-all
                      ${isSelected 
                        ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm' 
                        : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
                      }
                    `}
                  >
                    <span className="font-medium">{type}</span>
                    <div className={`
                      w-5 h-5 rounded border flex items-center justify-center transition-colors
                      ${isSelected ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-300'}
                    `}>
                      {isSelected && <Icons.Check />}
                      {!isSelected && <span className="w-5 h-5"></span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button 
            disabled={loading}
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center mt-4"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : "Access Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
