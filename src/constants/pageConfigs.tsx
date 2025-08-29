import React from 'react';
import { 
  Calendar, Megaphone, MapPin, Calculator, MessageSquare, Package, 
  FileText, Shield, FolderOpen, Phone, Vote, UserCheck, Car, UserCog, FileSearch, Users 
} from 'lucide-react';

export interface PageConfig {
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
}

export const PAGE_CONFIGS: Record<string, PageConfig> = {
  events: {
    title: "Event Management",
    description: "Manage society events, sponsors, and fund tracking",
    icon: <Calendar className="h-6 w-6" />,
    features: [
      'Create and manage events with venue booking',
      'Track event sponsors and sponsorship amounts',
      'Monitor event expenses vs funds collected',
      'Timeline view of past and upcoming events',
      'Generate event financial reports'
    ]
  },
  notices: {
    title: "Notice Board",
    description: "Manage society notices and announcements",
    icon: <Megaphone className="h-6 w-6" />,
    features: [
      'Create and publish notices with attachments',
      'Set notice expiry dates and status',
      'Pin board style display for active notices',
      'Archive old notices for reference',
      'Send notification alerts to residents'
    ]
  },
  facilities: {
    title: "Facility Booking",
    description: "Manage facility bookings and approvals",
    icon: <MapPin className="h-6 w-6" />,
    features: [
      'Calendar view for facility availability',
      'Booking management for Terrace, Pool, Gym, Clubhouse',
      'Approve/reject booking requests',
      'Time slot management and conflicts resolution',
      'Booking history and usage reports'
    ]
  },
  accounting: {
    title: "Accounting",
    description: "Society finance and accounting management",
    icon: <Calculator className="h-6 w-6" />,
    features: [
      'Track total funds, income, and expenses',
      'Separate tabs for income and expense categories',
      'Monthly income vs expense trend charts',
      'Generate financial reports (PDF/Excel)',
      'Budget planning and variance analysis'
    ]
  },
  complaints: {
    title: "Complaint Box",
    description: "Handle resident complaints and feedback",
    icon: <MessageSquare className="h-6 w-6" />,
    features: [
      'Track complaints by status and category',
      'Assign complaints to staff or admin',
      'Send responses and updates to residents',
      'Filter by date range and complaint type',
      'Generate complaint resolution reports'
    ]
  },
  inventory: {
    title: "Store Room (Inventory)",
    description: "Manage society inventory and assets",
    icon: <Package className="h-6 w-6" />,
    features: [
      'Track inventory items with quantities',
      'Borrow/return log for residents',
      'Item status: Available/Loaned/Under Maintenance',
      'Purchase history and vendor management',
      'Low stock alerts and reorder management'
    ]
  },
  reports: {
    title: "Reports",
    description: "Generate various society reports",
    icon: <FileText className="h-6 w-6" />,
    features: [
      'Accounts report with income/expense summary',
      'Event reports with fund tracking',
      'Maintenance payment reports',
      'Visual charts and graphs for insights',
      'Export reports in multiple formats'
    ]
  },
  security: {
    title: "Security Management",
    description: "Manage security guards and attendance",
    icon: <Shield className="h-6 w-6" />,
    features: [
      'Guard database with contact information',
      'Attendance tracking with calendar view',
      'Shift timing management',
      'Salary payout history',
      'Performance monitoring and reports'
    ]
  },
  documents: {
    title: "Document Management",
    description: "Store and organize society documents",
    icon: <FolderOpen className="h-6 w-6" />,
    features: [
      'Upload and categorize documents',
      'Legal, Financial, Meeting Minutes categories',
      'Document search and filtering',
      'Version control and access permissions',
      'Secure document sharing with residents'
    ]
  },
  emergency: {
    title: "Emergency/Helpdesk",
    description: "Emergency contacts and helpdesk services",
    icon: <Phone className="h-6 w-6" />,
    features: [
      'Emergency contact database (Plumber, Electrician, Doctor)',
      'Quick dial functionality for emergencies',
      'Service provider availability status',
      'Helpdesk ticket management',
      'Emergency response time tracking'
    ]
  },
  polls: {
    title: "Polls/Voting",
    description: "Create polls and manage society voting",
    icon: <Vote className="h-6 w-6" />,
    features: [
      'Create multi-option polls with deadlines',
      'Real-time voting results with percentages',
      'Anonymous and named voting options',
      'Poll history with result archives',
      'Voting eligibility and participation tracking'
    ]
  },
  visitors: {
    title: "Visitor Management",
    description: "Track and manage society visitors",
    icon: <UserCheck className="h-6 w-6" />,
    features: [
      'Visitor entry/exit tracking',
      'Purpose of visit and flat number logging',
      'Vehicle number registration',
      'Daily and monthly visitor reports',
      'Security integration for gate management'
    ]
  },
  parking: {
    title: "Parking Management",
    description: "Manage parking slots and allocations",
    icon: <Car className="h-6 w-6" />,
    features: [
      'Parking slot allocation to residents',
      'Guest parking management',
      'Vehicle registration and tracking',
      'Parking availability monitoring',
      'Parking violation reporting'
    ]
  },
  staff: {
    title: "Staff Management",
    description: "Manage society staff and HR functions",
    icon: <UserCog className="h-6 w-6" />,
    features: [
      'Staff database with roles and contacts',
      'Attendance tracking for all staff',
      'Salary management and payment history',
      'Performance evaluation and reviews',
      'Staff scheduling and shift management'
    ]
  },
  directory: {
    title: "Resident Directory",
    description: "Complete directory of all society residents",
    icon: <Users className="h-6 w-6" />,
    features: [
      'Comprehensive resident contact information',
      'Floor-wise and building-wise organization',
      'Family composition and member details',
      'Search and filter capabilities',
      'Emergency contact information',
      'Occupation and parking slot details'
    ]
  },
  audit: {
    title: "Audit Logs",
    description: "System activity logs and audit trail",
    icon: <FileSearch className="h-6 w-6" />,
    features: [
      'Complete audit trail of all system actions',
      'User activity tracking with timestamps',
      'Filter logs by module, date, and user',
      'Security monitoring and access logs',
      'Compliance reporting and data export'
    ]
  }
};