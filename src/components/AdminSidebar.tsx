import React, { useState } from 'react';
import { 
  Home, Users, Wrench, Calendar, Megaphone, MapPin, Calculator, 
  MessageSquare, Package, FileText, Shield, FolderOpen, Phone, 
  Vote, UserCheck, Car, UserCog, FileSearch, Building2, LogOut, Menu, X 
} from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './ui/sheet';

interface AdminSidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  onLogout: () => void;
  user: { username: string; role: string };
}

export function AdminSidebar({ currentPage, onPageChange, onLogout, user }: AdminSidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench },
    { id: 'events', label: 'Event Management', icon: Calendar },
    { id: 'notices', label: 'Notice Board', icon: Megaphone },
    { id: 'facilities', label: 'Facility Booking', icon: MapPin },
    { id: 'accounting', label: 'Accounting', icon: Calculator },
    { id: 'complaints', label: 'Complaint Box', icon: MessageSquare },
    { id: 'inventory', label: 'Store Room', icon: Package },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'security', label: 'Security Management', icon: Shield },
    { id: 'documents', label: 'Document Management', icon: FolderOpen },
    { id: 'emergency', label: 'Emergency/Helpdesk', icon: Phone },
    { id: 'polls', label: 'Polls/Voting', icon: Vote },
    { id: 'visitors', label: 'Visitor Management', icon: UserCheck },
    { id: 'parking', label: 'Parking Management', icon: Car },
    { id: 'staff', label: 'Staff Management', icon: UserCog },
    { id: 'directory', label: 'Resident Directory', icon: Users },
    { id: 'audit', label: 'Audit Logs', icon: FileSearch }
  ];

  const handlePageChange = (page: string) => {
    onPageChange(page);
    setIsMobileOpen(false);
  };

  const SidebarContent = () => (
    <div className="w-64 bg-sidebar border-r border-sidebar-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2 mb-2">
          <Building2 className="h-6 w-6 text-sidebar-primary" />
          <span className="font-bold text-sidebar-foreground">Society Admin</span>
        </div>
        <p className="text-sm text-sidebar-foreground/70">{user.role}</p>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-4">
        <nav className="px-2 space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Button
                key={item.id}
                variant={currentPage === item.id ? "secondary" : "ghost"}
                className={`w-full justify-start gap-2 h-9 ${
                  currentPage === item.id 
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground' 
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }`}
                onClick={() => handlePageChange(item.id)}
              >
                <IconComponent className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm truncate">{item.label}</span>
              </Button>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-4">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetTrigger asChild>
          <Button 
            variant="ghost" 
            size="icon"
            className="fixed top-4 left-4 z-50 md:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
          <SheetDescription className="sr-only">
            Society admin panel navigation menu
          </SheetDescription>
          <SidebarContent />
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <SidebarContent />
      </div>
    </>
  );
}