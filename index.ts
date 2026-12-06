export type ClinicStatus = "active" | "inactive";
export type AgentStatus = "active" | "paused" | "draft";
export type CallStatus = "answered" | "missed" | "voicemail";
export type BookingStatus = "booked" | "none" | "cancelled";
export type AppointmentStatus = "confirmed" | "pending" | "cancelled" | "completed";
export type IntegrationStatus = "connected" | "not_connected" | "demo";

export interface Clinic {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  timezone: string;
  status: ClinicStatus;
  agentId: string | null;
  services: string[];
  appointmentDuration: number;
  businessHours: string;
  monthlyCalls: number;
  answerRate: number;
}

export interface Agent {
  id: string;
  name: string;
  clinicId: string | null;
  clinicName: string;
  voice: string;
  language: string;
  status: AgentStatus;
  greeting: string;
  calls: number;
  avgDuration: number;
  bookingRate: number;
}

export interface PhoneNumber {
  id: string;
  number: string;
  label: string;
  clinicName: string;
  agentName: string;
  status: "active" | "inactive";
  type: "Local" | "Toll-free";
}

export interface CallLog {
  id: string;
  caller: string;
  clinicName: string;
  agentName: string;
  startedAt: string;
  endedAt: string;
  duration: number;
  status: CallStatus;
  booking: BookingStatus;
  summary: string;
  recordingAvailable: boolean;
}

export interface Appointment {
  id: string;
  patient: string;
  phone: string;
  clinicName: string;
  date: string;
  time: string;
  type: string;
  status: AppointmentStatus;
  source: "AI Receptionist" | "Front desk" | "Website";
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  status: IntegrationStatus;
  category: string;
}

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: "paid" | "open";
  period: string;
}
