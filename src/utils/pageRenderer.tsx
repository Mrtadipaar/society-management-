import React from 'react';
import { Dashboard } from '../components/Dashboard';
import { UserManagement } from '../components/UserManagement';
import { MaintenanceManagement } from '../components/MaintenanceManagement';
import { EventManagement } from '../components/EventManagement';
import { NoticeBoard } from '../components/NoticeBoard';
import { FacilityBooking } from '../components/FacilityBooking';
import { Accounting } from '../components/Accounting';
import { ComplaintsManagement } from '../components/ComplaintsManagement';
import { InventoryManagement } from '../components/InventoryManagement';
import { ReportsAnalytics } from '../components/ReportsAnalytics';
import { SecurityManagement } from '../components/SecurityManagement';
import { DocumentManagement } from '../components/DocumentManagement';
import { VisitorManagement } from '../components/VisitorManagement';
import { ParkingManagement } from '../components/ParkingManagement';
import { EmergencyManagement } from '../components/EmergencyManagement';
import { PollsVoting } from '../components/PollsVoting';
import { StaffManagement } from '../components/StaffManagement';
import { ResidentDirectory } from '../components/ResidentDirectory';
import { AuditLogs } from '../components/AuditLogs';
import { PagePlaceholder } from '../components/PagePlaceholder';
import { 
  MessageSquare, UserCheck, Car, FolderOpen, Users, 
  Package, Phone, Shield, Zap, FileText, Settings, FileSearch 
} from 'lucide-react';

interface User {
  username: string;
  role: string;
}

export function renderPage(page: string, user: User) {
  switch (page) {
    case 'dashboard':
      return <Dashboard user={user} />;
    case 'users':
      return <UserManagement />;
    case 'maintenance':
      return <MaintenanceManagement />;
    case 'events':
      return <EventManagement />;
    case 'notices':
      return <NoticeBoard />;
    case 'facilities':
      return <FacilityBooking />;
    case 'accounting':
      return <Accounting />;
    case 'complaints':
      return <ComplaintsManagement />;
    case 'visitors':
      return <VisitorManagement />;
    case 'parking':
      return <ParkingManagement />;
    case 'documents':
      return <DocumentManagement />;
    case 'polls':
      return <PollsVoting />;
    case 'staff':
      return <StaffManagement />;
    case 'directory':
      return <ResidentDirectory />;
    case 'vendors':
      return <PagePlaceholder title="Vendor Management" description="Manage service providers and vendor contracts" icon={<Users className="h-6 w-6" />} />;
    case 'inventory':
      return <InventoryManagement />;
    case 'communication':
      return <PagePlaceholder title="Communication Hub" description="Broadcast messages and announcements to residents" icon={<Phone className="h-6 w-6" />} />;
    case 'security':
      return <SecurityManagement />;
    case 'utilities':
      return <PagePlaceholder title="Utilities Management" description="Track utility usage and manage service connections" icon={<Zap className="h-6 w-6" />} />;
    case 'reports':
      return <ReportsAnalytics />;
    case 'settings':
      return <PagePlaceholder title="System Settings" description="Configure system preferences and society information" icon={<Settings className="h-6 w-6" />} />;
    case 'audit':
      return <AuditLogs />;
    case 'emergency':
      return <EmergencyManagement />;
    default:
      return <Dashboard user={user} />;
  }
}