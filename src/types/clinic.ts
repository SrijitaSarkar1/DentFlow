export type LeadStatus = 'new' | 'contacted' | 'booked' | 'lost';

export type LeadSource =
  | 'Instagram'
  | 'WhatsApp'
  | 'Walk-in'
  | 'Phone call'
  | 'Website'
  | 'Referral';

export interface Clinic {
  id: string;
  name: string;
}

export interface Lead {
  id: string;
  clinic_id: string;
  name: string;
  phone: string;
  treatment: string;
  source: string;
  status: LeadStatus;
  follow_up_step: number;
  created_at: string;
}

export interface Appointment {
  id: string;
  clinic_id: string;
  lead_id: string;
  starts_at: string;
  created_at: string;
}

export type DashboardTab = 'leads' | 'follow-ups' | 'appointments';
