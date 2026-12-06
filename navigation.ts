import {
  BarChart3,
  BookOpen,
  Bot,
  Building2,
  CalendarDays,
  CreditCard,
  LayoutDashboard,
  Phone,
  PhoneCall,
  Plug,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const mainNav: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Clinics", href: "/clinics", icon: Building2 },
  { label: "AI Agents", href: "/agents", icon: Bot },
  { label: "Phone Numbers", href: "/phone-numbers", icon: Phone },
  { label: "Call History", href: "/calls", icon: PhoneCall },
  { label: "Appointments", href: "/appointments", icon: CalendarDays },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Knowledge Base", href: "/knowledge-base", icon: BookOpen },
  { label: "Integrations", href: "/integrations", icon: Plug },
  { label: "Billing & Usage", href: "/billing", icon: CreditCard },
  { label: "Team Members", href: "/team", icon: Users },
  { label: "Settings", href: "/settings", icon: Settings },
];
