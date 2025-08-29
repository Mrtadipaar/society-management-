import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FileSearch, Download, Filter, Calendar as CalendarIcon, Shield, User, Settings, AlertTriangle, Activity, Eye, Lock, Database } from 'lucide-react';

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  module: string;
  details: string;
  ipAddress: string;
  userAgent: string;
  status: 'success' | 'warning' | 'error';
  severity: 'low' | 'medium' | 'high' | 'critical';
}

const mockAuditLogs: AuditLog[] = [
  {
    id: '1',
    timestamp: '2024-12-22 14:30:25',
    user: 'admin@society.com',
    action: 'User Login',
    module: 'Authentication',
    details: 'Successful admin login from dashboard',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    status: 'success',
    severity: 'low'
  },
  {
    id: '2',
    timestamp: '2024-12-22 14:25:12',
    user: 'president@society.com',
    action: 'Data Export',
    module: 'Reports',
    details: 'Exported maintenance payment report (PDF)',
    ipAddress: '192.168.1.105',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    status: 'success',
    severity: 'medium'
  },
  {
    id: '3',
    timestamp: '2024-12-22 14:20:45',
    user: 'vicepresident@society.com',
    action: 'Record Updated',
    module: 'User Management',
    details: 'Updated resident profile for Flat B-204',
    ipAddress: '192.168.1.108',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
    status: 'success',
    severity: 'medium'
  },
  {
    id: '4',
    timestamp: '2024-12-22 14:15:33',
    user: 'unknown',
    action: 'Failed Login',
    module: 'Authentication',
    details: 'Failed login attempt with incorrect credentials',
    ipAddress: '203.142.65.42',
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
    status: 'error',
    severity: 'high'
  },
  {
    id: '5',
    timestamp: '2024-12-22 14:10:18',
    user: 'admin@society.com',
    action: 'System Configuration',
    module: 'Settings',
    details: 'Updated society maintenance charges configuration',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    status: 'success',
    severity: 'high'
  },
  {
    id: '6',
    timestamp: '2024-12-22 14:05:27',
    user: 'president@society.com',
    action: 'Record Deleted',
    module: 'Event Management',
    details: 'Deleted expired event: "Diwali Celebration 2023"',
    ipAddress: '192.168.1.105',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    status: 'warning',
    severity: 'medium'
  },
  {
    id: '7',
    timestamp: '2024-12-22 13:58:44',
    user: 'vicepresident@society.com',
    action: 'File Upload',
    module: 'Document Management',
    details: 'Uploaded society meeting minutes (Dec 2024)',
    ipAddress: '192.168.1.108',
    userAgent: 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
    status: 'success',
    severity: 'low'
  },
  {
    id: '8',
    timestamp: '2024-12-22 13:45:19',
    user: 'system',
    action: 'Automated Backup',
    module: 'System',
    details: 'Daily database backup completed successfully',
    ipAddress: 'localhost',
    userAgent: 'System Process',
    status: 'success',
    severity: 'low'
  }
];

const activityData = [
  { hour: '00', logins: 2, actions: 5 },
  { hour: '01', logins: 1, actions: 3 },
  { hour: '02', logins: 0, actions: 2 },
  { hour: '03', logins: 0, actions: 1 },
  { hour: '04', logins: 1, actions: 2 },
  { hour: '05', logins: 3, actions: 8 },
  { hour: '06', logins: 5, actions: 12 },
  { hour: '07', logins: 8, actions: 18 },
  { hour: '08', logins: 12, actions: 25 },
  { hour: '09', logins: 15, actions: 32 },
  { hour: '10', logins: 18, actions: 38 },
  { hour: '11', logins: 20, actions: 42 },
  { hour: '12', logins: 16, actions: 35 },
  { hour: '13', logins: 14, actions: 28 },
  { hour: '14', logins: 22, actions: 45 },
  { hour: '15', logins: 19, actions: 40 },
  { hour: '16', logins: 17, actions: 36 },
  { hour: '17', logins: 21, actions: 44 },
  { hour: '18', logins: 25, actions: 50 },
  { hour: '19', logins: 18, actions: 38 },
  { hour: '20', logins: 12, actions: 28 },
  { hour: '21', logins: 8, actions: 18 },
  { hour: '22', logins: 5, actions: 12 },
  { hour: '23', logins: 3, actions: 8 }
];

const moduleStats = [
  { module: 'Authentication', actions: 145, errors: 8 },
  { module: 'User Management', actions: 89, errors: 2 },
  { module: 'Maintenance', actions: 67, errors: 1 },
  { module: 'Event Management', actions: 45, errors: 0 },
  { module: 'Document Management', actions: 34, errors: 0 },
  { module: 'Reports', actions: 56, errors: 3 },
  { module: 'Settings', actions: 23, errors: 1 }
];

export function AuditLogs() {
  const [logs, setLogs] = useState<AuditLog[]>(mockAuditLogs);
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});

  const filteredLogs = logs.filter(log => {
    const matchesModule = selectedModule === 'all' || log.module.toLowerCase() === selectedModule.toLowerCase();
    const matchesSeverity = selectedSeverity === 'all' || log.severity === selectedSeverity;
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesModule && matchesSeverity && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-blue-100 text-blue-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalLogs = logs.length;
  const todayLogs = logs.filter(log => log.timestamp.startsWith('2024-12-22')).length;
  const errorLogs = logs.filter(log => log.status === 'error').length;
  const highSeverityLogs = logs.filter(log => log.severity === 'high' || log.severity === 'critical').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-100 rounded-xl">
              <FileSearch className="h-8 w-8 text-slate-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Audit Logs</h1>
              <p className="text-gray-600">Track system activities and maintain comprehensive audit trails</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-slate-300">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Filter
            </Button>
            <Button className="bg-slate-600 hover:bg-slate-700">
              <Download className="h-4 w-4 mr-2" />
              Export Logs
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-slate-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Logs</CardTitle>
              <Database className="h-4 w-4 text-slate-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-600">{totalLogs}</div>
              <p className="text-xs text-muted-foreground">All recorded activities</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Activity</CardTitle>
              <Activity className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{todayLogs}</div>
              <p className="text-xs text-muted-foreground">Actions logged today</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Error Events</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{errorLogs}</div>
              <p className="text-xs text-muted-foreground">Failed operations</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Priority</CardTitle>
              <Shield className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{highSeverityLogs}</div>
              <p className="text-xs text-muted-foreground">Critical security events</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-slate-600" />
                Hourly Activity Pattern
              </CardTitle>
              <CardDescription>System activity distribution throughout the day</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="logins" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    dot={{ fill: '#3B82F6', strokeWidth: 2, r: 3 }}
                    name="Logins"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="actions" 
                    stroke="#64748B" 
                    strokeWidth={2}
                    dot={{ fill: '#64748B', strokeWidth: 2, r: 3 }}
                    name="Actions"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-slate-600" />
                Module Activity Summary
              </CardTitle>
              <CardDescription>Activity breakdown by system modules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {moduleStats.map((module, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-sm">{module.module}</span>
                      <div className="flex gap-4 text-xs">
                        <span className="text-green-600">{module.actions} actions</span>
                        <span className="text-red-600">{module.errors} errors</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-slate-600 h-2 rounded-full"
                        style={{ width: `${(module.actions / 150) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Audit Logs Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle>System Audit Trail</CardTitle>
                <CardDescription>Comprehensive log of all system activities and user actions</CardDescription>
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Search logs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64"
                />
                <Select value={selectedModule} onValueChange={setSelectedModule}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Module" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Modules</SelectItem>
                    <SelectItem value="authentication">Authentication</SelectItem>
                    <SelectItem value="user management">User Management</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="reports">Reports</SelectItem>
                    <SelectItem value="settings">Settings</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Module</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono text-xs">
                      {log.timestamp}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="bg-slate-100 text-slate-600 text-xs">
                            {log.user === 'system' ? 'SYS' : log.user === 'unknown' ? '?' : log.user.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{log.user}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{log.action}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{log.module}</Badge>
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <div className="truncate text-sm" title={log.details}>
                        {log.details}
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {log.ipAddress}
                    </TableCell>
                    <TableCell>
                      <Badge className={`${getStatusColor(log.status)} text-white`}>
                        {log.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getSeverityColor(log.severity)}>
                        {log.severity}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}