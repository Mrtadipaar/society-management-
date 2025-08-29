import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar, Plus, Search, Filter, Download, Eye, Edit, Trash2, IndianRupee, Users, TrendingUp, CalendarDays } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function EventManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [activeTab, setActiveTab] = useState('events');

  const eventStats = [
    {
      title: 'Events This Year',
      value: '12',
      icon: CalendarDays,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Total Sponsors',
      value: '28',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Funds Raised',
      value: '₹3,25,000',
      icon: IndianRupee,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Net Balance',
      value: '₹85,000',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const mockEvents = [
    {
      id: 1,
      name: 'Diwali Celebration 2025',
      date: '2025-10-24',
      venue: 'Community Hall',
      organizer: 'Cultural Committee',
      fundCollected: 125000,
      expenses: 95000,
      status: 'Upcoming'
    },
    {
      id: 2,
      name: 'Holi Festival',
      date: '2025-03-14',
      venue: 'Main Garden',
      organizer: 'Sports Committee',
      fundCollected: 75000,
      expenses: 65000,
      status: 'Completed'
    },
    {
      id: 3,
      name: 'Independence Day Celebration',
      date: '2025-08-15',
      venue: 'Society Premises',
      organizer: 'Society Admin',
      fundCollected: 50000,
      expenses: 45000,
      status: 'Completed'
    },
    {
      id: 4,
      name: 'New Year Party 2026',
      date: '2025-12-31',
      venue: 'Rooftop',
      organizer: 'Entertainment Committee',
      fundCollected: 0,
      expenses: 0,
      status: 'Planning'
    },
    {
      id: 5,
      name: 'Ganesh Chaturthi',
      date: '2025-08-29',
      venue: 'Main Entrance',
      organizer: 'Religious Committee',
      fundCollected: 85000,
      expenses: 70000,
      status: 'Completed'
    },
    {
      id: 6,
      name: 'Children\'s Day Fun Fair',
      date: '2025-11-14',
      venue: 'Playground',
      organizer: 'Kids Committee',
      fundCollected: 40000,
      expenses: 35000,
      status: 'Upcoming'
    }
  ];

  const mockSponsors = [
    {
      id: 1,
      name: 'Sunrise Enterprises',
      contactPerson: 'Mr. Rajesh Kumar',
      phone: '+91 9876543210',
      email: 'contact@sunrise.com',
      sponsoredAmount: 50000,
      eventsSponsored: 3,
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop'
    },
    {
      id: 2,
      name: 'Tech Solutions Ltd',
      contactPerson: 'Ms. Priya Sharma',
      phone: '+91 9876543211',
      email: 'priya@techsolutions.com',
      sponsoredAmount: 75000,
      eventsSponsored: 4,
      logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100&h=100&fit=crop'
    },
    {
      id: 3,
      name: 'Green Foods',
      contactPerson: 'Mr. Amit Patel',
      phone: '+91 9876543212',
      email: 'amit@greenfoods.com',
      sponsoredAmount: 30000,
      eventsSponsored: 2,
      logo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=100&h=100&fit=crop'
    },
    {
      id: 4,
      name: 'City Bank',
      contactPerson: 'Ms. Kavya Reddy',
      phone: '+91 9876543213',
      email: 'kavya@citybank.com',
      sponsoredAmount: 100000,
      eventsSponsored: 5,
      logo: 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?w=100&h=100&fit=crop'
    }
  ];

  const monthlyData = [
    { month: 'Jan', income: 85000, expense: 70000 },
    { month: 'Feb', income: 65000, expense: 55000 },
    { month: 'Mar', income: 75000, expense: 65000 },
    { month: 'Apr', income: 45000, expense: 40000 },
    { month: 'May', income: 55000, expense: 50000 },
    { month: 'Jun', income: 70000, expense: 60000 },
    { month: 'Jul', income: 85000, expense: 75000 },
    { month: 'Aug', income: 95000, expense: 80000 }
  ];

  const expenseBreakdown = [
    { name: 'Decorations', value: 35, color: '#8884d8' },
    { name: 'Food & Catering', value: 40, color: '#82ca9d' },
    { name: 'Entertainment', value: 15, color: '#ffc658' },
    { name: 'Venue & Equipment', value: 10, color: '#ff7c7c' }
  ];

  const filteredEvents = mockEvents.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.organizer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || event.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'Upcoming':
        return <Badge className="bg-blue-100 text-blue-800">Upcoming</Badge>;
      case 'Planning':
        return <Badge className="bg-orange-100 text-orange-800">Planning</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Calendar className="h-6 w-6" />
            Event Management
          </h1>
          <p className="text-muted-foreground">Manage society events, sponsors, and fund tracking</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Event
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Event</DialogTitle>
            </DialogHeader>
            <DialogDescription>
              Create a new event for the society.
            </DialogDescription>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="eventName">Event Name</Label>
                <Input id="eventName" placeholder="e.g., Diwali Celebration" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventDate">Event Date</Label>
                  <Input id="eventDate" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="venue">Venue</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select venue" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="community-hall">Community Hall</SelectItem>
                      <SelectItem value="main-garden">Main Garden</SelectItem>
                      <SelectItem value="rooftop">Rooftop</SelectItem>
                      <SelectItem value="playground">Playground</SelectItem>
                      <SelectItem value="main-entrance">Main Entrance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="organizer">Organizer</Label>
                <Input id="organizer" placeholder="Committee or person name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Event description..." rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="budget">Estimated Budget</Label>
                  <Input id="budget" type="number" placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expectedAttendees">Expected Attendees</Label>
                  <Input id="expectedAttendees" type="number" placeholder="0" />
                </div>
              </div>
              <Button className="w-full">Create Event</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {eventStats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <IconComponent className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Financial Overview Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Income vs Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: number) => [`₹${value.toLocaleString()}`, '']} />
                <Bar dataKey="income" fill="#3b82f6" name="Income" />
                <Bar dataKey="expense" fill="#ef4444" name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Events and Sponsors */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="sponsors">Sponsors</TabsTrigger>
        </TabsList>

        <TabsContent value="events" className="space-y-4">
          {/* Search and Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 flex items-center gap-2">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search events by name or organizer..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="upcoming">Upcoming</SelectItem>
                    <SelectItem value="planning">Planning</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Export Report
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Events Table */}
          <Card>
            <CardHeader>
              <CardTitle>Events ({filteredEvents.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event Name</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Venue</TableHead>
                    <TableHead>Organizer</TableHead>
                    <TableHead>Fund Collected</TableHead>
                    <TableHead>Expenses</TableHead>
                    <TableHead>Net Profit</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium">{event.name}</TableCell>
                      <TableCell>{event.date}</TableCell>
                      <TableCell>{event.venue}</TableCell>
                      <TableCell>{event.organizer}</TableCell>
                      <TableCell>₹{event.fundCollected.toLocaleString()}</TableCell>
                      <TableCell>₹{event.expenses.toLocaleString()}</TableCell>
                      <TableCell>
                        <span className={event.fundCollected - event.expenses >= 0 ? 'text-green-600' : 'text-red-600'}>
                          ₹{(event.fundCollected - event.expenses).toLocaleString()}
                        </span>
                      </TableCell>
                      <TableCell>{getStatusBadge(event.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive">
                            <Trash2 className="h-4 w-4" />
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

        <TabsContent value="sponsors" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3>Event Sponsors</h3>
              <p className="text-sm text-muted-foreground">Manage sponsor relationships and contributions</p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Sponsor
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Sponsor</DialogTitle>
                </DialogHeader>
                <DialogDescription>
                  Add a new sponsor for the event.
                </DialogDescription>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="sponsorName">Company Name</Label>
                    <Input id="sponsorName" placeholder="Company name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPerson">Contact Person</Label>
                    <Input id="contactPerson" placeholder="Contact person name" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" placeholder="+91 9876543210" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="email@company.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sponsorAmount">Sponsorship Amount</Label>
                    <Input id="sponsorAmount" type="number" placeholder="0" />
                  </div>
                  <Button className="w-full">Add Sponsor</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Sponsors Table */}
          <Card>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Total Sponsored</TableHead>
                    <TableHead>Events Sponsored</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockSponsors.map((sponsor) => (
                    <TableRow key={sponsor.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={sponsor.logo}
                            alt={sponsor.name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <span className="font-medium">{sponsor.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{sponsor.contactPerson}</TableCell>
                      <TableCell>{sponsor.phone}</TableCell>
                      <TableCell>{sponsor.email}</TableCell>
                      <TableCell>₹{sponsor.sponsoredAmount.toLocaleString()}</TableCell>
                      <TableCell>{sponsor.eventsSponsored}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-destructive">
                            <Trash2 className="h-4 w-4" />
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
      </Tabs>

      {/* Timeline Section */}
      <Card>
        <CardHeader>
          <CardTitle>Event Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockEvents
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .slice(0, 6)
              .map((event, index) => (
              <div key={event.id} className="flex items-center gap-4 p-4 border rounded-lg">
                <div className={`w-3 h-3 rounded-full ${
                  event.status === 'Completed' ? 'bg-green-500' :
                  event.status === 'Upcoming' ? 'bg-blue-500' : 'bg-orange-500'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{event.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {event.date} • {event.venue} • {event.organizer}
                      </p>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(event.status)}
                      {event.status === 'Completed' && (
                        <p className="text-sm text-muted-foreground mt-1">
                          Profit: <span className="text-green-600">₹{(event.fundCollected - event.expenses).toLocaleString()}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}