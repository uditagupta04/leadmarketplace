export enum ServiceType {
  PLUMBER = 'Plumber',
  ELECTRICIAN = 'Electrician',
  PLASTERER = 'Plasterer'
}

export interface User {
  id: string;
  name: string;
  email: string;
  serviceTypes: ServiceType[];
  credits: number; // New field for credit system
  ghlSubAccountId?: string;
  isNewAccount: boolean;
}

export interface Lead {
  id: string;
  title: string;
  location: string;
  description: string;
  budget: string;
  postedAt: string;
  category: ServiceType[];
  purchasedByServiceTypes: ServiceType[];
  clientName: string;
  clientPhone: string;
}

export interface PurchaseRecord {
  id: string;
  leadId: string;
  userId: string;
  purchasedAt: string;
  leadSnapshot: Lead;
  ghlOpportunityId: string;
  generatedFormUrl: string;
}

export type ViewState = 'HOME' | 'LOGIN' | 'MARKETPLACE' | 'MY_LEADS' | 'LEAD_SUCCESS';
