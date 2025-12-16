import { Lead, PurchaseRecord, ServiceType, User } from "./types";

// --- MOCK DATA ---

const MOCK_LEADS: Lead[] = [
  {
    id: 'l-101',
    title: 'Full House Re-piping Required',
    location: 'Downtown Metro, Block 4',
    description: 'Looking for a certified professional to re-pipe a 2-story house. Copper pipes preferred.',
    budget: '$4,000 - $6,000',
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    category: [ServiceType.PLUMBER],
    purchasedByServiceTypes: [],
    clientName: 'Alice Johnson',
    clientPhone: '(555) 123-4567'
  },
  {
    id: 'l-102',
    title: 'Kitchen Renovation: Electrical & Plumbing',
    location: 'Westside Suburbs',
    description: 'Complete kitchen overhaul. Need plumbing for sink/dishwasher and electrical for new appliances.',
    budget: '$2,500',
    postedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    category: [ServiceType.PLUMBER, ServiceType.ELECTRICIAN],
    purchasedByServiceTypes: [ServiceType.PLUMBER], // Already bought by a plumber!
    clientName: 'Bob Smith',
    clientPhone: '(555) 987-6543'
  },
  {
    id: 'l-103',
    title: 'Emergency: Circuit Breaker Failure',
    location: 'Uptown Commercial District',
    description: 'Main breaker keeps tripping in a small retail store. Urgent fix needed.',
    budget: '$500 - $1,000',
    postedAt: new Date().toISOString(),
    category: [ServiceType.ELECTRICIAN],
    purchasedByServiceTypes: [],
    clientName: 'Carol White',
    clientPhone: '(555) 555-0199'
  },
  {
    id: 'l-104',
    title: 'Living Room Wall Plastering',
    location: 'North Hills',
    description: 'Need smooth finish plastering for a 15x20 living room. Walls are currently stripped.',
    budget: '$1,200',
    postedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    category: [ServiceType.PLASTERER],
    purchasedByServiceTypes: [],
    clientName: 'David Brown',
    clientPhone: '(555) 333-2222'
  }
];

// --- MOCK API SERVICE ---

class MockBackendService {
  private leads: Lead[] = [...MOCK_LEADS];
  private purchases: PurchaseRecord[] = [];
  
  // Login / Sync Logic
  async login(email: string, name: string, serviceTypes: ServiceType[]): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate checking existing GHL subaccounts
        const isExisting = Math.random() > 0.7; // 30% chance they exist in "Old System"
        
        console.log(`[Backend] Syncing user ${email} with services: ${serviceTypes.join(', ')}...`);
        
        resolve({
          id: `u-${Date.now()}`,
          name,
          email,
          serviceTypes, // Store array
          isNewAccount: !isExisting,
          ghlSubAccountId: `ghl-${Math.floor(Math.random() * 10000)}`
        });
      }, 800);
    });
  }

  // Get Leads relevant to the user
  async getLeadsForUser(user: User): Promise<Lead[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const available = this.leads.filter(lead => {
            // 1. Is this lead relevant to ANY of their services?
            const isRelevant = lead.category.some(cat => user.serviceTypes.includes(cat));
            
            // 2. Has it already been bought by someone of THIS SAME service type?
            // If I am a Plumber, I shouldn't see leads bought by Plumbers.
            // If I am Plumber AND Electrician, I shouldn't see leads bought by Plumbers OR Electricians (depending on lead category).
            
            // Check if any of the lead's categories that match the user's skills have already been purchased.
            const isTakenByCompetitor = lead.purchasedByServiceTypes.some(takenCat => user.serviceTypes.includes(takenCat));
            
            return isRelevant && !isTakenByCompetitor;
        });
        resolve(available);
      }, 500);
    });
  }

  async getMyPurchases(userId: string): Promise<PurchaseRecord[]> {
      return this.purchases.filter(p => p.userId === userId);
  }

  // Purchase Logic
  async purchaseLead(user: User, leadId: string): Promise<PurchaseRecord> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const leadIndex = this.leads.findIndex(l => l.id === leadId);
        if (leadIndex === -1) {
            reject("Lead not found");
            return;
        }

        const lead = this.leads[leadIndex];

        // Double check availability (concurrency simulation)
        const isTakenByCompetitor = lead.purchasedByServiceTypes.some(takenCat => user.serviceTypes.includes(takenCat));
        if (isTakenByCompetitor) {
            reject("This lead was just purchased by another provider.");
            return;
        }

        // Update central lead state
        // We mark the lead as purchased for ALL categories that the user possesses which are relevant to the lead.
        const relevantCategories = lead.category.filter(cat => user.serviceTypes.includes(cat));
        lead.purchasedByServiceTypes.push(...relevantCategories);
        
        // Simulate GHL Opportunity Creation
        console.log(`[GHL Integration] Creating Opportunity for Lead ${lead.clientName} under Subaccount ${user.ghlSubAccountId}`);
        
        const newRecord: PurchaseRecord = {
            id: `purchase-${Date.now()}`,
            leadId: lead.id,
            userId: user.id,
            purchasedAt: new Date().toISOString(),
            leadSnapshot: { ...lead }, // Snapshot details
            ghlOpportunityId: `opp-${Math.floor(Math.random() * 100000)}`,
            generatedFormUrl: `https://forms.leadmarket.com/intake/${user.ghlSubAccountId}/${lead.id}`
        };

        this.purchases.push(newRecord);
        resolve(newRecord);
      }, 1000);
    });
  }
}

export const api = new MockBackendService();
