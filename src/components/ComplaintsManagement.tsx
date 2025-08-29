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
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { 
  MessageSquare, Plus, Search, Filter, Download, Eye, Clock, CheckCircle, 
  XCircle, AlertTriangle, Calendar, User, Building2, Phone, Mail, FileText,
  TrendingUp, TrendingDown
} from 'lucide-react';

interface Complaint {
  id: string;
  ticketNumber: string;
  title: string;
  description: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  submittedBy: string;
  flatNumber: string;
  contactNumber: string;
  email: string;
  dateSubmitted: string;
  dateResolved?: string;
  assignedTo?: string;
  resolution?: string;
  attachments?: string[];
  timeline: TimelineEntry[];
}

interface TimelineEntry {
  id: string;
  action: string;
  description: string;
  user: string;
  timestamp: string;
}

export function ComplaintsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [isAddComplaintOpen, setIsAddComplaintOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Mock data
  const complaintStats = {
    total: 156,
    open: 23,
    inProgress: 18,
    resolved: 95,
    closed: 20,
    avgResolutionTime: '3.2 days',
    satisfactionRate: '4.2/5'
  };

  const monthlyTrends = [
    { month: 'Jan', submitted: 45, resolved: 42 },
    { month: 'Feb', submitted: 38, resolved: 35 },
    { month: 'Mar', submitted: 52, resolved: 48 },
    { month: 'Apr', submitted: 41, resolved: 45 },
    { month: 'May', submitted: 47, resolved: 44 },
    { month: 'Jun', submitted: 39, resolved: 41 },
  ];

  const categoryBreakdown = [
    { category: 'Maintenance', count: 45, color: '#0088FE' },
    { category: 'Noise', count: 32, color: '#00C49F' },
    { category: 'Security', count: 28, color: '#FFBB28' },
    { category: 'Parking', count: 24, color: '#FF8042' },
    { category: 'Utilities', count: 18, color: '#8884d8' },
    { category: 'Other', count: 9, color: '#82ca9d' }
  ];

  const mockComplaints: Complaint[] = [
    {
      id: '1',
      ticketNumber: 'CMP-2024-001',
      title: 'Water leakage in parking area',
      description: 'There is continuous water leakage in the basement parking area near slot B-15. The water is causing damage to vehicles and creating a slippery surface.',
      category: 'Maintenance',
      priority: 'High',
      status: 'In Progress',
      submittedBy: 'Rajesh Kumar',
      flatNumber: 'A-101',
      contactNumber: '+91 9876543210',
      email: 'rajesh@email.com',
      dateSubmitted: '2024-12-10',
      assignedTo: 'Maintenance Team',
      timeline: [
        { id: '1', action: 'Complaint Submitted', description: 'Complaint submitted by resident', user: 'Rajesh Kumar', timestamp: '2024-12-10 09:30 AM' },
        { id: '2', action: 'Assigned', description: 'Complaint assigned to maintenance team', user: 'Admin', timestamp: '2024-12-10 11:15 AM' },
        { id: '3', action: 'Investigation Started', description: 'Maintenance team started investigation', user: 'Maintenance Team', timestamp: '2024-12-11 08:00 AM' }
      ]
    },
    {
      id: '2',
      ticketNumber: 'CMP-2024-002',
      title: 'Loud music from flat C-302',
      description: 'Neighbors in flat C-302 are playing loud music during night hours, disturbing other residents.',
      category: 'Noise',
      priority: 'Medium',
      status: 'Open',
      submittedBy: 'Priya Sharma',
      flatNumber: 'C-301',
      contactNumber: '+91 9876543211',
      email: 'priya@email.com',
      dateSubmitted: '2024-12-12',
      timeline: [
        { id: '1', action: 'Complaint Submitted', description: 'Noise complaint submitted', user: 'Priya Sharma', timestamp: '2024-12-12 10:45 PM' }
      ]
    },
    {
      id: '3',
      ticketNumber: 'CMP-2024-003',
      title: 'Elevator not working properly',
      description: 'Elevator in Block B is making strange noises and stopped working twice this week.',
      category: 'Maintenance',
      priority: 'Critical',
      status: 'Resolved',
      submittedBy: 'Sunil Gupta',
      flatNumber: 'B-201',
      contactNumber: '+91 9876543212',
      email: 'sunil@email.com',
      dateSubmitted: '2024-12-08',
      dateResolved: '2024-12-11',
      assignedTo: 'Technical Team',
      resolution: 'Elevator serviced and faulty cables replaced. Tested and working normally.',
      timeline: [
        { id: '1', action: 'Complaint Submitted', description: 'Elevator issue reported', user: 'Sunil Gupta', timestamp: '2024-12-08 02:30 PM' },
        { id: '2', action: 'Assigned', description: 'Assigned to technical team', user: 'Admin', timestamp: '2024-12-08 03:00 PM' },
        { id: '3', action: 'Service Started', description: 'Technical team started elevator service', user: 'Technical Team', timestamp: '2024-12-09 09:00 AM' },
        { id: '4', action: 'Resolved', description: 'Elevator repaired and tested successfully', user: 'Technical Team', timestamp: '2024-12-11 04:30 PM' }
      ]
    },
    {
      id: '4',
      ticketNumber: 'CMP-2024-004',
      title: 'Security guard absent during night shift',
      description: 'Security guard was not present at the main gate during night shift on 10th December.',
      category: 'Security',
      priority: 'High',
      status: 'Closed',
      submittedBy: 'Meera Jain',
      flatNumber: 'B-202',
      contactNumber: '+91 9876543213',
      email: 'meera@email.com',
      dateSubmitted: '2024-12-11',
      dateResolved: '2024-12-12',
      assignedTo: 'Security Manager',
      resolution: 'Spoke with security agency. Guard was sick and replacement was arranged but arrived late. New protocols implemented.',
      timeline: [
        { id: '1', action: 'Complaint Submitted', description: 'Security issue reported', user: 'Meera Jain', timestamp: '2024-12-11 07:30 AM' },
        { id: '2', action: 'Investigation', description: 'Security manager contacted agency', user: 'Security Manager', timestamp: '2024-12-11 09:00 AM' },
        { id: '3', action: 'Resolved', description: 'Issue resolved and new protocols implemented', user: 'Security Manager', timestamp: '2024-12-12 11:00 AM' },
        { id: '4', action: 'Closed', description: 'Complaint closed after resident confirmation', user: 'Admin', timestamp: '2024-12-12 02:00 PM' }
      ]
    },
    {
      id: '5',
      ticketNumber: 'CMP-2024-005',
      title: 'Unauthorized parking in visitor slot',
      description: 'Someone is regularly parking their car in visitor parking slot without permission.',
      category: 'Parking',
      priority: 'Low',
      status: 'Open',
      submittedBy: 'Vikram Singh',
      flatNumber: 'C-301',
      contactNumber: '+91 9876543214',
      email: 'vikram@email.com',
      dateSubmitted: '2024-12-13',
      timeline: [
        { id: '1', action: 'Complaint Submitted', description: 'Parking violation reported', user: 'Vikram Singh', timestamp: '2024-12-13 06:15 PM' }
      ]
    }
  ];

  const filteredComplaints = mockComplaints.filter(complaint => {
    const matchesSearch = complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.submittedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || complaint.status.toLowerCase().replace(' ', '') === filterStatus;
    const matchesPriority = filterPriority === 'all' || complaint.priority.toLowerCase() === filterPriority;
    const matchesCategory = filterCategory === 'all' || complaint.category.toLowerCase() === filterCategory;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  const handleAddComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddComplaintOpen(false);
  };

  const handleViewComplaint = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setIsDetailOpen(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Open':
        return <Badge className="bg-blue-100 text-blue-800">Open</Badge>;
      case 'In Progress':
        return <Badge className="bg-orange-100 text-orange-800">In Progress</Badge>;
      case 'Resolved':
        return <Badge className="bg-green-100 text-green-800">Resolved</Badge>;
      case 'Closed':
        return <Badge variant="secondary">Closed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return <Badge variant="destructive">Critical</Badge>;
      case 'High':
        return <Badge className="bg-red-100 text-red-800">High</Badge>;
      case 'Medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'Low':
        return <Badge className="bg-gray-100 text-gray-800">Low</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            <MessageSquare className="h-6 w-6" />
            Complaints Management
          </h1>
          <p className="text-muted-foreground">Handle and track resident complaints and grievances</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Dialog open={isAddComplaintOpen} onOpenChange={setIsAddComplaintOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Complaint
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Submit New Complaint</DialogTitle>
                <DialogDescription>
                  Submit a new complaint or grievance on behalf of a resident.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddComplaint} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="submittedBy">Submitted By</Label>
                    <Input id="submittedBy" placeholder="Resident name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="flatNumber">Flat Number</Label>
                    <Input id="flatNumber" placeholder="e.g., A-101" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact">Contact Number</Label>
                    <Input id="contact" placeholder="+91 9876543210" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="resident@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">Complaint Title</Label>
                  <Input id="title" placeholder="Brief description of the issue" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="noise">Noise</SelectItem>
                        <SelectItem value="security">Security</SelectItem>
                        <SelectItem value="parking">Parking</SelectItem>
                        <SelectItem value="utilities">Utilities</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Detailed Description</Label>
                  <Textarea id="description" placeholder="Provide a detailed description of the complaint..." rows={4} />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsAddComplaintOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Submit Complaint</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="complaints">All Complaints</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Complaints</CardTitle>
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{complaintStats.total}</div>
                <p className="text-xs text-muted-foreground">All time complaints</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Open & In Progress</CardTitle>
                <Clock className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{complaintStats.open + complaintStats.inProgress}</div>
                <p className="text-xs text-muted-foreground">Requires attention</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resolved</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{complaintStats.resolved}</div>
                <p className="text-xs text-muted-foreground">Successfully resolved</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Resolution Time</CardTitle>
                <TrendingUp className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{complaintStats.avgResolutionTime}</div>
                <p className="text-xs text-muted-foreground">Average time to resolve</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Complaint Trends</CardTitle>
                <CardDescription>Complaints submitted vs resolved</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="submitted" stroke="#ef4444" strokeWidth={2} name="Submitted" />
                    <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2} name="Resolved" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Complaints by Category</CardTitle>
                <CardDescription>Distribution of complaint types</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryBreakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({category, percent}) => `${category} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {categoryBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Complaints */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Complaints</CardTitle>
              <CardDescription>Latest complaints requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ticket #</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted By</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockComplaints.slice(0, 5).map((complaint) => (
                    <TableRow key={complaint.id}>
                      <TableCell className="font-medium">{complaint.ticketNumber}</TableCell>
                      <TableCell className="max-w-xs truncate">{complaint.title}</TableCell>
                      <TableCell>{complaint.category}</TableCell>
                      <TableCell>{getPriorityBadge(complaint.priority)}</TableCell>
                      <TableCell>{getStatusBadge(complaint.status)}</TableCell>
                      <TableCell>{complaint.submittedBy}</TableCell>
                      <TableCell>{new Date(complaint.dateSubmitted).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="complaints" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search complaints..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="inprogress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterPriority} onValueChange={setFilterPriority}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="noise">Noise</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                    <SelectItem value="parking">Parking</SelectItem>
                    <SelectItem value="utilities">Utilities</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Complaints Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Complaints ({filteredComplaints.length})</CardTitle>
              <CardDescription>Complete list of complaints and their status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ticket #</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted By</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredComplaints.map((complaint) => (
                    <TableRow key={complaint.id}>
                      <TableCell className="font-medium">{complaint.ticketNumber}</TableCell>
                      <TableCell className="max-w-xs">
                        <div className="truncate">{complaint.title}</div>
                      </TableCell>
                      <TableCell>{complaint.category}</TableCell>
                      <TableCell>{getPriorityBadge(complaint.priority)}</TableCell>
                      <TableCell>{getStatusBadge(complaint.status)}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{complaint.submittedBy}</div>
                          <div className="text-sm text-muted-foreground">{complaint.flatNumber}</div>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(complaint.dateSubmitted).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleViewComplaint(complaint)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Resolution Time Analysis</CardTitle>
                <CardDescription>Average time to resolve complaints by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { category: 'Maintenance', avgDays: 4.2 },
                    { category: 'Security', avgDays: 2.1 },
                    { category: 'Noise', avgDays: 3.8 },
                    { category: 'Parking', avgDays: 2.5 },
                    { category: 'Utilities', avgDays: 5.1 },
                    { category: 'Other', avgDays: 3.2 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value} days`, 'Avg Resolution Time']} />
                    <Bar dataKey="avgDays" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Status Distribution</CardTitle>
                <CardDescription>Current status of all complaints</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { status: 'Open', count: complaintStats.open, color: '#3b82f6' },
                        { status: 'In Progress', count: complaintStats.inProgress, color: '#f59e0b' },
                        { status: 'Resolved', count: complaintStats.resolved, color: '#10b981' },
                        { status: 'Closed', count: complaintStats.closed, color: '#6b7280' }
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({status, percent}) => `${status} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {[
                        { status: 'Open', count: complaintStats.open, color: '#3b82f6' },
                        { status: 'In Progress', count: complaintStats.inProgress, color: '#f59e0b' },
                        { status: 'Resolved', count: complaintStats.resolved, color: '#10b981' },
                        { status: 'Closed', count: complaintStats.closed, color: '#6b7280' }
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Monthly Report</CardTitle>
                <CardDescription>Complete monthly complaints report</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select month" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-12">December 2024</SelectItem>
                      <SelectItem value="2024-11">November 2024</SelectItem>
                      <SelectItem value="2024-10">October 2024</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <FileText className="h-4 w-4 mr-2" />
                      PDF
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Download className="h-4 w-4 mr-2" />
                      Excel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Category Analysis</CardTitle>
                <CardDescription>Detailed breakdown by complaint category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                      <SelectItem value="year">This Year</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <FileText className="h-4 w-4 mr-2" />
                      PDF
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Download className="h-4 w-4 mr-2" />
                      Excel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Resolution Summary</CardTitle>
                <CardDescription>Performance and resolution metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timeframe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <FileText className="h-4 w-4 mr-2" />
                      PDF
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Download className="h-4 w-4 mr-2" />
                      Excel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Complaint Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              {selectedComplaint?.ticketNumber}
            </DialogTitle>
            <DialogDescription>
              {selectedComplaint?.title}
            </DialogDescription>
          </DialogHeader>
          {selectedComplaint && (
            <ScrollArea className="max-h-[60vh]">
              <div className="space-y-6">
                {/* Complaint Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm text-muted-foreground">Status</Label>
                      <div className="mt-1">{getStatusBadge(selectedComplaint.status)}</div>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Priority</Label>
                      <div className="mt-1">{getPriorityBadge(selectedComplaint.priority)}</div>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Category</Label>
                      <p className="mt-1">{selectedComplaint.category}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm text-muted-foreground">Submitted By</Label>
                      <div className="mt-1">
                        <p className="font-medium">{selectedComplaint.submittedBy}</p>
                        <p className="text-sm text-muted-foreground">{selectedComplaint.flatNumber}</p>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Contact</Label>
                      <div className="mt-1">
                        <p className="text-sm flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {selectedComplaint.contactNumber}
                        </p>
                        <p className="text-sm flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {selectedComplaint.email}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Description */}
                <div>
                  <Label className="text-sm text-muted-foreground">Description</Label>
                  <p className="mt-2 text-sm">{selectedComplaint.description}</p>
                </div>

                {selectedComplaint.resolution && (
                  <>
                    <Separator />
                    <div>
                      <Label className="text-sm text-muted-foreground">Resolution</Label>
                      <p className="mt-2 text-sm bg-green-50 p-3 rounded-lg">{selectedComplaint.resolution}</p>
                    </div>
                  </>
                )}

                <Separator />

                {/* Timeline */}
                <div>
                  <Label className="text-sm text-muted-foreground">Timeline</Label>
                  <div className="mt-3 space-y-3">
                    {selectedComplaint.timeline.map((entry, index) => (
                      <div key={entry.id} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          {index < selectedComplaint.timeline.length - 1 && (
                            <div className="w-px h-8 bg-border"></div>
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-sm">{entry.action}</p>
                            <span className="text-xs text-muted-foreground">by {entry.user}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{entry.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">{entry.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
              Close
            </Button>
            <Button>Update Status</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}