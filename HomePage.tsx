import React from 'react';
import * as Icons from './Icons';
import { ViewState } from './types';

interface HomePageProps {
  onNavigate: (view: ViewState) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
           <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
        </div>
        
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 text-center">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
              New features for Plumbers and Electricians. <span className="font-semibold text-blue-600 cursor-pointer">Read more <span aria-hidden="true">&rarr;</span></span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Grow your business with verified leads.
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Stop chasing customers. LeadMarket Pro delivers high-intent opportunities directly to your dashboard. Instant integration with your CRM.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <button
              onClick={() => onNavigate('LOGIN')}
              className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 flex items-center gap-2"
            >
              Get Started <Icons.ArrowRight />
            </button>
            <button onClick={() => onNavigate('LOGIN')} className="text-sm font-semibold leading-6 text-gray-900">
              Log in <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Feature Section */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-blue-600">Work Smarter</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to close the deal
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
                    <Icons.Zap />
                  </div>
                  Instant CRM Sync
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Leads are automatically created as Opportunities in HighLevel (GHL) immediately upon purchase.
                </dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
                    <Icons.Shield />
                  </div>
                  Exclusive Access
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Smart filtering ensures you only see leads relevant to your trade. Once you buy, competitors can't see it.
                </dd>
              </div>
              <div className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
                     <Icons.QrCode />
                  </div>
                  Smart Onboarding
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">
                  Automated QR codes and intake forms help you collect client details before you even arrive on site.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
