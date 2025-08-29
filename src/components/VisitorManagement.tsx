import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Progress } from './ui/progress';
import { Textarea } from './ui/textarea';
import { 
  UserCheck, Users, Clock, LogIn, LogOut, Search, Filter,
  Plus, Eye, Edit, CheckCircle, XCircle, AlertTriangle,
  Phone, Car, Home, Calendar, QrCode, Bell, Shield,
  Activity, MapPin, User, Building, Timer, Smartphone,
  Camera, Download, Upload, Settings, RefreshCw, Zap,
  TrendingUp, TrendingDown, Wifi, WifiOff, CheckCheck
} from 'lucide-react';
import { Area, AreaChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface Visitor {
  id: string;
  name: string;
  phone: string;
  email?: string;
  visitingFlat: string;
  hostName: string;
  purpose: string;
  entryTime: string;
  exitTime?: string;
  status: 'Checked In' | 'Checked Out' | 'Overstay' | 'Expected';
  vehicleNumber?: string;
  idDocument: string;
  photo?: string;
  securityNotes?: string;
  approvalStatus: 'Approved' | 'Pending' | 'Rejected';
  qrCode: string;
}

interface SecurityLog {
  id: string;
  timestamp: string;
  event: string;
  visitorId?: string;
  visitorName?: string;
  location: string;
  severity: 'Info' | 'Warning' | 'Critical';
  details: string;
  guardOnDuty: string;
}

export function VisitorManagement() {
  const [selectedTab, setSelectedTab] = useState('live-tracking');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);
  const [isVisitorDetailOpen, setIsVisitorDetailOpen] = useState(false);
  const [selectedVisitor, setSelectedVisitor] = useState<Visitor | null>(null);

  // Mock data
  const visitorStats = {
    totalToday: 47,
    currentlyInside: 23,
    expectedVisitors: 8,
    overstayVisitors: 2,
    totalThisWeek: 312,
    avgDuration: 142 // minutes
  };

  // Area chart data for visitor traffic
  const visitorTrafficData = [
    { time: '6 AM', count: 2, expected: 1 },
    { time: '8 AM', count: 8, expected: 6 },
    { time: '10 AM', count: 15, expected: 12 },
    { time: '12 PM', count: 23, expected: 20 },
    { time: '2 PM', count: 18, expected: 16 },
    { time: '4 PM', count: 21, expected: 18 },
    { time: '6 PM', count: 25, expected: 22 },
    { time: '8 PM', count: 12, expected: 10 },
    { time: '10 PM', count: 6, expected: 4 }
  ];

  // Line chart data for weekly trends
  const weeklyTrendData = [
    { day: 'Mon', visitors: 45, duration: 135 },
    { day: 'Tue', visitors: 52, duration: 148 },
    { day: 'Wed', visitors: 38, duration: 125 },
    { day: 'Thu', visitors: 61, duration: 162 },
    { day: 'Fri', visitors: 48, duration: 140 },
    { day: 'Sat', visitors: 35, duration: 118 },
    { day: 'Sun', visitors: 33, duration: 110 }
  ];

  const mockVisitors: Visitor[] = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      phone: '+91 9876543210',
      email: 'rajesh@email.com',
      visitingFlat: 'A-101',
      hostName: 'Priya Sharma',
      purpose: 'Personal Visit',
      entryTime: '2024-12-15 14:30:00',
      status: 'Checked In',
      vehicleNumber: 'MH12AB1234',
      idDocument: 'Aadhar: 1234-5678-9012',
      approvalStatus: 'Approved',
      qrCode: 'QR001'
    },
    {
      id: '2',
      name: 'Delivery Executive',
      phone: '+91 9876543211',
      visitingFlat: 'B-205',
      hostName: 'Amit Patel',
      purpose: 'Package Delivery',
      entryTime: '2024-12-15 15:15:00',
      exitTime: '2024-12-15 15:25:00',
      status: 'Checked Out',
      vehicleNumber: 'MH14CD5678',
      idDocument: 'Company ID: DEL001',
      approvalStatus: 'Approved',
      qrCode: 'QR002'
    },
    {
      id: '3',
      name: 'Dr. Sarah Wilson',
      phone: '+91 9876543212',
      email: 'sarah@clinic.com',
      visitingFlat: 'C-302',
      hostName: 'John Smith',
      purpose: 'Medical Consultation',
      entryTime: '2024-12-15 10:00:00',
      status: 'Overstay',
      idDocument: 'Medical License: DOC123',
      approvalStatus: 'Approved',
      securityNotes: 'Extended visit approved by host',
      qrCode: 'QR003'
    },
    {
      id: '4',
      name: 'Maria Rodriguez',
      phone: '+91 9876543213',
      visitingFlat: 'A-305',
      hostName: 'David Lee',
      purpose: 'Business Meeting',
      entryTime: '2024-12-15 16:00:00',
      status: 'Expected',
      approvalStatus: 'Pending',
      qrCode: 'QR004'
    }
  ];

  const mockSecurityLogs: SecurityLog[] = [
    {
      id: '1',
      timestamp: '2024-12-15 15:45:00',
      event: 'Visitor Check-out',
      visitorId: '2',
      visitorName: 'Delivery Executive',
      location: 'Main Gate',
      severity: 'Info',
      details: 'Normal exit after successful delivery',
      guardOnDuty: 'Security Guard - Ram'
    },
    {
      id: '2',
      timestamp: '2024-12-15 14:30:00',
      event: 'Visitor Overstay Alert',
      visitorId: '3',
      visitorName: 'Dr. Sarah Wilson',
      location: 'C-302',
      severity: 'Warning',
      details: 'Visitor exceeded expected duration by 2 hours',
      guardOnDuty: 'Security Guard - Shyam'
    },
    {
      id: '3',
      timestamp: '2024-12-15 13:15:00',
      event: 'Unauthorized Entry Attempt',
      location: 'Side Gate',
      severity: 'Critical',
      details: 'Unknown person attempted to enter without registration',
      guardOnDuty: 'Security Guard - Kumar'
    }
  ];

  const filteredVisitors = mockVisitors.filter(visitor => {
    const matchesSearch = visitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         visitor.visitingFlat.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || visitor.status.toLowerCase().includes(selectedStatus.toLowerCase());
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Checked In': return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'Checked Out': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Overstay': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Expected': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getApprovalColor = (status: string) => {
    switch (status) {
      case 'Approved': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Info': return 'bg-teal-100 text-teal-800';
      case 'Warning': return 'bg-orange-100 text-orange-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleViewVisitor = (visitor: Visitor) => {
    setSelectedVisitor(visitor);
    setIsVisitorDetailOpen(true);
  };

  const formatDuration = (entryTime: string, exitTime?: string) => {
    const entry = new Date(entryTime);
    const exit = exitTime ? new Date(exitTime) : new Date();
    const diffMinutes = Math.floor((exit.getTime() - entry.getTime()) / (1000 * 60));
    
    if (diffMinutes < 60) return `${diffMinutes}m`;
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="space-y-6 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 min-h-full p-6 -m-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold flex items-center gap-3 text-teal-900">
            <div className="p-2 bg-teal-200 rounded-lg">
              <UserCheck className="h-8 w-8 text-teal-800" />
            </div>
            Visitor Gateway
          </h1>
          <p className="text-teal-700 mt-1">Track and manage visitor entries and security logs</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="bg-white/70 border-teal-300 text-teal-800 hover:bg-teal-100">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button variant="outline" size="sm" className="bg-white/70 border-teal-300 text-teal-800 hover:bg-teal-100">
            <QrCode className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Dialog open={isCheckInOpen} onOpenChange={setIsCheckInOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-teal-600 hover:bg-teal-700 text-white shadow-md">
                <Plus className="h-4 w-4 mr-2" />
                New Visitor
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] bg-gradient-to-b from-teal-50 to-cyan-50">
              <DialogHeader>
                <DialogTitle className="text-teal-900">Register New Visitor</DialogTitle>
                <DialogDescription className="text-teal-700">
                  Register a new visitor for check-in to the society.
                </DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="visitorName">Visitor Name</Label>
                    <Input id="visitorName" placeholder="Full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+91 9876543210" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="visitingFlat">Visiting Flat</Label>
                    <Input id="visitingFlat" placeholder="A-101" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hostName">Host Name</Label>
                    <Input id="hostName" placeholder="Resident name" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose of Visit</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="personal">Personal Visit</SelectItem>
                      <SelectItem value="business">Business Meeting</SelectItem>
                      <SelectItem value="delivery">Delivery</SelectItem>
                      <SelectItem value="service">Service/Maintenance</SelectItem>
                      <SelectItem value="medical">Medical Consultation</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vehicleNumber">Vehicle Number (Optional)</Label>
                    <Input id="vehicleNumber" placeholder="MH12AB1234" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="idDocument">ID Document</Label>
                    <Input id="idDocument" placeholder="Aadhar/DL/Passport" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Security Notes (Optional)</Label>
                  <Textarea id="notes" placeholder="Any special instructions..." rows={3} />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsCheckInOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-teal-600 hover:bg-teal-700">
                    <UserCheck className="h-4 w-4 mr-2" />
                    Register Visitor
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Real-time Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card className="bg-white/70 backdrop-blur-sm border-teal-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-teal-700">Today's Visitors</p>
                <p className="text-2xl font-bold text-teal-900">{visitorStats.totalToday}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-green-600" />
                  <span className="text-xs text-green-600">+12%</span>
                </div>
              </div>
              <Users className="h-8 w-8 text-teal-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 backdrop-blur-sm border-teal-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-teal-700">Currently Inside</p>
                <p className="text-2xl font-bold text-teal-900">{visitorStats.currentlyInside}</p>
                <div className="h-2 bg-teal-200 rounded-full mt-2">
                  <div className="h-2 bg-teal-600 rounded-full" style={{width: '76%'}}></div>
                </div>
              </div>
              <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-blue-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700">Expected Today</p>
                <p className="text-2xl font-bold text-blue-900">{visitorStats.expectedVisitors}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-orange-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700">Overstay Alerts</p>
                <p className="text-2xl font-bold text-orange-900">{visitorStats.overstayVisitors}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-purple-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700">This Week</p>
                <p className="text-2xl font-bold text-purple-900">{visitorStats.totalThisWeek}</p>
              </div>
              <Activity className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-cyan-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-700">Avg Duration</p>
                <p className="text-2xl font-bold text-cyan-900">{Math.floor(visitorStats.avgDuration/60)}h {visitorStats.avgDuration%60}m</p>
              </div>
              <Timer className="h-8 w-8 text-cyan-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="bg-white/70 backdrop-blur-sm border border-teal-200">
          <TabsTrigger value="live-tracking" className="data-[state=active]:bg-teal-200 data-[state=active]:text-teal-900">Live Tracking</TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-teal-200 data-[state=active]:text-teal-900">Analytics</TabsTrigger>
          <TabsTrigger value="visitor-list" className="data-[state=active]:bg-teal-200 data-[state=active]:text-teal-900">Visitor List</TabsTrigger>
          <TabsTrigger value="security-logs" className="data-[state=active]:bg-teal-200 data-[state=active]:text-teal-900">Security Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="live-tracking" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Live Visitor Status */}
            <Card className="bg-white/80 backdrop-blur-sm border-teal-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-teal-900">
                  <Activity className="h-5 w-5" />
                  Live Visitor Status
                </CardTitle>
                <CardDescription className="text-teal-700">Real-time visitor tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockVisitors.filter(v => v.status === 'Checked In').map((visitor) => (
                    <div key={visitor.id} className="flex items-center justify-between p-3 bg-teal-50 rounded-lg border border-teal-200">
                      <div className="flex items-center gap-3">
                        <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                        <div>
                          <p className="font-medium text-teal-900">{visitor.name}</p>
                          <p className="text-sm text-teal-700">{visitor.visitingFlat} • {visitor.purpose}</p>
                          <p className="text-xs text-teal-600">
                            Duration: {formatDuration(visitor.entryTime)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(visitor.status)}>
                          {visitor.status}
                        </Badge>
                        <p className="text-xs text-teal-600 mt-1">
                          {new Date(visitor.entryTime).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-white/80 backdrop-blur-sm border-teal-200">
              <CardHeader>
                <CardTitle className="text-teal-900">Quick Actions</CardTitle>
                <CardDescription className="text-teal-700">Reception desk controls</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button className="h-16 bg-teal-600 hover:bg-teal-700 flex flex-col items-center gap-1">
                    <LogIn className="h-6 w-6" />
                    <span className="text-sm">Check In</span>
                  </Button>
                  <Button className="h-16 bg-cyan-600 hover:bg-cyan-700 flex flex-col items-center gap-1">
                    <LogOut className="h-6 w-6" />
                    <span className="text-sm">Check Out</span>
                  </Button>
                  <Button className="h-16 bg-blue-600 hover:bg-blue-700 flex flex-col items-center gap-1">
                    <QrCode className="h-6 w-6" />
                    <span className="text-sm">Scan QR</span>
                  </Button>
                  <Button className="h-16 bg-purple-600 hover:bg-purple-700 flex flex-col items-center gap-1">
                    <Bell className="h-6 w-6" />
                    <span className="text-sm">Notify Host</span>
                  </Button>
                </div>
                
                <Separator className="my-4" />
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2 bg-orange-50 rounded border border-orange-200">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <span className="text-sm text-orange-800">Overstay Alerts</span>
                    </div>
                    <Badge className="bg-orange-100 text-orange-800">{visitorStats.overstayVisitors}</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 bg-blue-50 rounded border border-blue-200">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span className="text-sm text-blue-800">Pending Approvals</span>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">3</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity Timeline */}
          <Card className="bg-white/80 backdrop-blur-sm border-teal-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <Clock className="h-5 w-5" />
                Recent Activity Timeline
              </CardTitle>
              <CardDescription className="text-teal-700">Latest visitor movements and events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-3 w-3 bg-green-500 rounded-full"></div>
                    <div className="w-px bg-gray-300 h-12"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-teal-900">Delivery Executive - Check Out</p>
                      <span className="text-sm text-teal-600">15:25</span>
                    </div>
                    <p className="text-sm text-teal-700">Package delivered to B-205, Duration: 10 minutes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-3 w-3 bg-blue-500 rounded-full"></div>
                    <div className="w-px bg-gray-300 h-12"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-teal-900">Rajesh Kumar - Check In</p>
                      <span className="text-sm text-teal-600">14:30</span>
                    </div>
                    <p className="text-sm text-teal-700">Personal visit to A-101, Host: Priya Sharma</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-3 w-3 bg-orange-500 rounded-full"></div>
                    <div className="w-px bg-gray-300 h-12"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-teal-900">Dr. Sarah Wilson - Overstay Alert</p>
                      <span className="text-sm text-teal-600">14:00</span>
                    </div>
                    <p className="text-sm text-teal-700">Extended visit at C-302, Host notified</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Visitor Traffic Area Chart */}
          <Card className="bg-white/80 backdrop-blur-sm border-teal-200">
            <CardHeader>
              <CardTitle className="text-teal-900">Daily Visitor Traffic Pattern</CardTitle>
              <CardDescription className="text-teal-700">Today's visitor flow vs expected pattern</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={visitorTrafficData}>
                    <defs>
                      <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="time" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#0f766e' }}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#0f766e' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        border: '1px solid #5eead4',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="count"
                      stroke="#0d9488"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorActual)"
                      name="Actual Visitors"
                    />
                    <Area
                      type="monotone"
                      dataKey="expected"
                      stroke="#06b6d4"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      fillOpacity={1}
                      fill="url(#colorExpected)"
                      name="Expected Visitors"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly Trends Line Chart */}
            <Card className="bg-white/80 backdrop-blur-sm border-teal-200">
              <CardHeader>
                <CardTitle className="text-teal-900">Weekly Visitor Trends</CardTitle>
                <CardDescription className="text-teal-700">Weekly visitor count and average duration</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weeklyTrendData}>
                      <XAxis 
                        dataKey="day" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#0f766e' }}
                      />
                      <YAxis 
                        yAxisId="visitors"
                        orientation="left"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#0d9488' }}
                      />
                      <YAxis 
                        yAxisId="duration"
                        orientation="right"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#06b6d4' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                          border: '1px solid #5eead4',
                          borderRadius: '8px'
                        }}
                      />
                      <Legend />
                      <Line
                        yAxisId="visitors"
                        type="monotone"
                        dataKey="visitors"
                        stroke="#0d9488"
                        strokeWidth={3}
                        dot={{ fill: '#0d9488', strokeWidth: 2, r: 4 }}
                        name="Visitors"
                      />
                      <Line
                        yAxisId="duration"
                        type="monotone"
                        dataKey="duration"
                        stroke="#06b6d4"
                        strokeWidth={3}
                        dot={{ fill: '#06b6d4', strokeWidth: 2, r: 4 }}
                        strokeDasharray="5 5"
                        name="Avg Duration (min)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Visitor Purpose Heatmap */}
            <Card className="bg-white/80 backdrop-blur-sm border-teal-200">
              <CardHeader>
                <CardTitle className="text-teal-900">Visit Purpose Distribution</CardTitle>
                <CardDescription className="text-teal-700">Heat map of visit types by time of day</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { purpose: 'Personal Visit', morning: 85, afternoon: 72, evening: 95 },
                    { purpose: 'Delivery', morning: 45, afternoon: 88, evening: 32 },
                    { purpose: 'Business Meeting', morning: 92, afternoon: 78, evening: 65 },
                    { purpose: 'Service/Maintenance', morning: 78, afternoon: 85, evening: 25 },
                    { purpose: 'Medical', morning: 65, afternoon: 45, evening: 15 }
                  ].map((item) => (
                    <div key={item.purpose} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-teal-800 font-medium">{item.purpose}</span>
                        <div className="flex gap-4 text-xs text-teal-600">
                          <span>Morning</span>
                          <span>Afternoon</span>
                          <span>Evening</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-1 h-6">
                        <div 
                          className="bg-teal-400 rounded-sm opacity-90" 
                          style={{opacity: item.morning / 100}}
                          title={`Morning: ${item.morning}%`}
                        ></div>
                        <div 
                          className="bg-cyan-400 rounded-sm opacity-90" 
                          style={{opacity: item.afternoon / 100}}
                          title={`Afternoon: ${item.afternoon}%`}
                        ></div>
                        <div 
                          className="bg-blue-400 rounded-sm opacity-90" 
                          style={{opacity: item.evening / 100}}
                          title={`Evening: ${item.evening}%`}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-teal-600 mt-4 pt-4 border-t border-teal-200">
                  <span>Low Activity</span>
                  <span>High Activity</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="visitor-list" className="space-y-6">
          {/* Search and Filter */}
          <Card className="bg-white/80 backdrop-blur-sm border-teal-200">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-teal-600" />
                  <Input
                    placeholder="Search visitors by name or flat..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/70 border-teal-300 focus:ring-teal-500"
                  />
                </div>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-48 bg-white/70 border-teal-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="checked in">Checked In</SelectItem>
                    <SelectItem value="checked out">Checked Out</SelectItem>
                    <SelectItem value="expected">Expected</SelectItem>
                    <SelectItem value="overstay">Overstay</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Visitor Table */}
          <Card className="bg-white/80 backdrop-blur-sm border-teal-200">
            <CardHeader>
              <CardTitle className="text-teal-900">Visitor Records</CardTitle>
              <CardDescription className="text-teal-700">Complete visitor information and status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-teal-50">
                    <TableHead className="text-teal-900">Visitor</TableHead>
                    <TableHead className="text-teal-900">Contact</TableHead>
                    <TableHead className="text-teal-900">Visiting</TableHead>
                    <TableHead className="text-teal-900">Purpose</TableHead>
                    <TableHead className="text-teal-900">Duration</TableHead>
                    <TableHead className="text-teal-900">Status</TableHead>
                    <TableHead className="text-teal-900">Approval</TableHead>
                    <TableHead className="text-teal-900">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVisitors.map((visitor) => (
                    <TableRow key={visitor.id} className="hover:bg-teal-50/50">
                      <TableCell>
                        <div>
                          <p className="font-medium text-teal-900">{visitor.name}</p>
                          <p className="text-sm text-teal-700">{visitor.idDocument}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3 text-teal-600" />
                          <span className="text-sm text-teal-800">{visitor.phone}</span>
                        </div>
                        {visitor.vehicleNumber && (
                          <div className="flex items-center gap-1 mt-1">
                            <Car className="h-3 w-3 text-teal-600" />
                            <span className="text-xs text-teal-600">{visitor.vehicleNumber}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium text-teal-900">{visitor.visitingFlat}</p>
                          <p className="text-sm text-teal-700">{visitor.hostName}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-teal-800">{visitor.purpose}</TableCell>
                      <TableCell className="text-teal-800">
                        {formatDuration(visitor.entryTime, visitor.exitTime)}
                        <br />
                        <span className="text-xs text-teal-600">
                          {new Date(visitor.entryTime).toLocaleTimeString()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(visitor.status)}>
                          {visitor.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getApprovalColor(visitor.approvalStatus)}>
                          {visitor.approvalStatus}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" onClick={() => handleViewVisitor(visitor)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <QrCode className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security-logs" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm border-teal-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-teal-900">
                <Shield className="h-5 w-5" />
                Security Event Logs
              </CardTitle>
              <CardDescription className="text-teal-700">Visitor-related security events and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-teal-50">
                    <TableHead className="text-teal-900">Timestamp</TableHead>
                    <TableHead className="text-teal-900">Event</TableHead>
                    <TableHead className="text-teal-900">Visitor</TableHead>
                    <TableHead className="text-teal-900">Location</TableHead>
                    <TableHead className="text-teal-900">Severity</TableHead>
                    <TableHead className="text-teal-900">Guard</TableHead>
                    <TableHead className="text-teal-900">Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockSecurityLogs.map((log) => (
                    <TableRow key={log.id} className="hover:bg-teal-50/50">
                      <TableCell className="text-teal-800">
                        {new Date(log.timestamp).toLocaleString()}
                      </TableCell>
                      <TableCell className="font-medium text-teal-900">{log.event}</TableCell>
                      <TableCell className="text-teal-800">
                        {log.visitorName || 'N/A'}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-teal-600" />
                          <span className="text-teal-800">{log.location}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(log.severity)}>
                          {log.severity}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-teal-800">{log.guardOnDuty}</TableCell>
                      <TableCell className="text-teal-800 max-w-xs truncate">{log.details}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Visitor Detail Dialog */}
      <Dialog open={isVisitorDetailOpen} onOpenChange={setIsVisitorDetailOpen}>
        <DialogContent className="sm:max-w-[700px] bg-gradient-to-b from-teal-50 to-cyan-50">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-teal-900">
              <User className="h-5 w-5" />
              Visitor Details
            </DialogTitle>
          </DialogHeader>
          {selectedVisitor && (
            <ScrollArea className="max-h-[60vh]">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 bg-teal-200 rounded-full flex items-center justify-center">
                    <User className="h-8 w-8 text-teal-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-teal-900">{selectedVisitor.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={getStatusColor(selectedVisitor.status)}>
                        {selectedVisitor.status}
                      </Badge>
                      <Badge className={getApprovalColor(selectedVisitor.approvalStatus)}>
                        {selectedVisitor.approvalStatus}
                      </Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm text-teal-700">Phone Number</Label>
                      <p className="text-teal-900">{selectedVisitor.phone}</p>
                    </div>
                    {selectedVisitor.email && (
                      <div>
                        <Label className="text-sm text-teal-700">Email</Label>
                        <p className="text-teal-900">{selectedVisitor.email}</p>
                      </div>
                    )}
                    <div>
                      <Label className="text-sm text-teal-700">ID Document</Label>
                      <p className="text-teal-900">{selectedVisitor.idDocument}</p>
                    </div>
                    {selectedVisitor.vehicleNumber && (
                      <div>
                        <Label className="text-sm text-teal-700">Vehicle Number</Label>
                        <p className="text-teal-900">{selectedVisitor.vehicleNumber}</p>
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm text-teal-700">Visiting Flat</Label>
                      <p className="text-teal-900">{selectedVisitor.visitingFlat}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-teal-700">Host Name</Label>
                      <p className="text-teal-900">{selectedVisitor.hostName}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-teal-700">Purpose</Label>
                      <p className="text-teal-900">{selectedVisitor.purpose}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-teal-700">QR Code</Label>
                      <p className="text-teal-900">{selectedVisitor.qrCode}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-teal-700">Entry Time</Label>
                    <p className="text-teal-900 flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(selectedVisitor.entryTime).toLocaleString()}
                    </p>
                  </div>
                  {selectedVisitor.exitTime && (
                    <div>
                      <Label className="text-sm text-teal-700">Exit Time</Label>
                      <p className="text-teal-900 flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(selectedVisitor.exitTime).toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <Label className="text-sm text-teal-700">Duration</Label>
                  <p className="text-teal-900">
                    {formatDuration(selectedVisitor.entryTime, selectedVisitor.exitTime)}
                  </p>
                </div>

                {selectedVisitor.securityNotes && (
                  <div>
                    <Label className="text-sm text-teal-700">Security Notes</Label>
                    <p className="text-teal-900 mt-1 p-3 bg-teal-50 rounded border border-teal-200">
                      {selectedVisitor.securityNotes}
                    </p>
                  </div>
                )}
              </div>
            </ScrollArea>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsVisitorDetailOpen(false)}>
              Close
            </Button>
            {selectedVisitor?.status === 'Checked In' && (
              <Button className="bg-cyan-600 hover:bg-cyan-700">
                <LogOut className="h-4 w-4 mr-2" />
                Check Out
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}