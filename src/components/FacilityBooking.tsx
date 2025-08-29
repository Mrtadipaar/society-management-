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
import { Calendar } from './ui/calendar';
import { 
  MapPin, Plus, Search, Filter, Download, Eye, Edit, Trash2, 
  Clock, Users, CheckCircle, XCircle, AlertTriangle, Calendar as CalendarIcon,
  Building, Waves, Dumbbell, Home, ChevronLeft, ChevronRight
} from 'lucide-react';

export function FacilityBooking() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterFacility, setFilterFacility] = useState('all');
  const [activeTab, setActiveTab] = useState('calendar');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const facilityStats = [
    {
      title: 'Total Bookings',
      value: '156',
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Pending Approvals',
      value: '8',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Active Bookings',
      value: '12',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Utilization Rate',
      value: '78%',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  const facilities = [
    { id: 'terrace', name: 'Terrace', icon: Building, color: 'bg-blue-50 border-blue-200', capacity: '50 people' },
    { id: 'pool', name: 'Swimming Pool', icon: Waves, color: 'bg-cyan-50 border-cyan-200', capacity: '30 people' },
    { id: 'gym', name: 'Gymnasium', icon: Dumbbell, color: 'bg-orange-50 border-orange-200', capacity: '20 people' },
    { id: 'clubhouse', name: 'Clubhouse', icon: Home, color: 'bg-green-50 border-green-200', capacity: '100 people' }
  ];

  const timeSlots = [
    '6:00 AM - 8:00 AM',
    '8:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM',
    '12:00 PM - 2:00 PM',
    '2:00 PM - 4:00 PM',
    '4:00 PM - 6:00 PM',
    '6:00 PM - 8:00 PM',
    '8:00 PM - 10:00 PM'
  ];

  const mockBookings = [
    {
      id: 1,
      facilityId: 'terrace',
      facilityName: 'Terrace',
      resident: 'Rajesh Kumar - A-101',
      phone: '+91 9876543210',
      date: '2025-08-25',
      timeSlot: '6:00 PM - 8:00 PM',
      purpose: 'Birthday Party',
      guests: 35,
      status: 'Pending',
      requestDate: '2025-08-20',
      specialRequirements: 'Sound system needed'
    },
    {
      id: 2,
      facilityId: 'pool',
      facilityName: 'Swimming Pool',
      resident: 'Priya Sharma - B-205',
      phone: '+91 9876543211',
      date: '2025-08-24',
      timeSlot: '10:00 AM - 12:00 PM',
      purpose: 'Swimming Training',
      guests: 8,
      status: 'Approved',
      requestDate: '2025-08-18',
      approvedDate: '2025-08-19',
      specialRequirements: 'None'
    },
    {
      id: 3,
      facilityId: 'gym',
      facilityName: 'Gymnasium',
      resident: 'Amit Patel - C-301',
      phone: '+91 9876543212',
      date: '2025-08-26',
      timeSlot: '8:00 AM - 10:00 AM',
      purpose: 'Fitness Workshop',
      guests: 15,
      status: 'Approved',
      requestDate: '2025-08-15',
      approvedDate: '2025-08-16',
      specialRequirements: 'Yoga mats required'
    },
    {
      id: 4,
      facilityId: 'clubhouse',
      facilityName: 'Clubhouse',
      resident: 'Kavya Reddy - D-102',
      phone: '+91 9876543213',
      date: '2025-08-27',
      timeSlot: '2:00 PM - 4:00 PM',
      purpose: 'Committee Meeting',
      guests: 25,
      status: 'Rejected',
      requestDate: '2025-08-21',
      rejectedDate: '2025-08-22',
      rejectionReason: 'Facility already booked for maintenance',
      specialRequirements: 'Projector and screen'
    },
    {
      id: 5,
      facilityId: 'terrace',
      facilityName: 'Terrace',
      resident: 'Sanjay Gupta - A-205',
      phone: '+91 9876543214',
      date: '2025-08-23',
      timeSlot: '4:00 PM - 6:00 PM',
      purpose: 'Engagement Ceremony',
      guests: 45,
      status: 'Completed',
      requestDate: '2025-08-10',
      approvedDate: '2025-08-11',
      specialRequirements: 'Decoration permission'
    },
    {
      id: 6,
      facilityId: 'pool',
      facilityName: 'Swimming Pool',
      resident: 'Neha Singh - B-103',
      phone: '+91 9876543215',
      date: '2025-08-28',
      timeSlot: '6:00 AM - 8:00 AM',
      purpose: 'Personal Training',
      guests: 3,
      status: 'Pending',
      requestDate: '2025-08-22',
      specialRequirements: 'Early access required'
    }
  ];

  const filteredBookings = mockBookings.filter(booking => {
    const matchesSearch = booking.resident.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.facilityName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || booking.status.toLowerCase() === filterStatus.toLowerCase();
    const matchesFacility = filterFacility === 'all' || booking.facilityId === filterFacility;
    
    return matchesSearch && matchesStatus && matchesFacility;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case 'Pending':
        return <Badge className="bg-orange-100 text-orange-800">Pending</Badge>;
      case 'Rejected':
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>;
      case 'Completed':
        return <Badge className="bg-blue-100 text-blue-800">Completed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getFacilityIcon = (facilityId: string) => {
    const facility = facilities.find(f => f.id === facilityId);
    if (!facility) return MapPin;
    return facility.icon;
  };

  const getBookingsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return mockBookings.filter(booking => booking.date === dateStr);
  };

  const hasBookingConflict = (facilityId: string, date: string, timeSlot: string, excludeId?: number) => {
    return mockBookings.some(booking => 
      booking.facilityId === facilityId && 
      booking.date === date && 
      booking.timeSlot === timeSlot && 
      booking.status !== 'Rejected' &&
      booking.id !== excludeId
    );
  };

  const CalendarView = () => {
    const today = new Date();
    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const navigateMonth = (direction: 'prev' | 'next') => {
      setCurrentMonth(prev => {
        const newMonth = new Date(prev);
        if (direction === 'prev') {
          newMonth.setMonth(prev.getMonth() - 1);
        } else {
          newMonth.setMonth(prev.getMonth() + 1);
        }
        return newMonth;
      });
    };

    const renderCalendarDay = (day: number) => {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const dateStr = date.toISOString().split('T')[0];
      const dayBookings = mockBookings.filter(booking => booking.date === dateStr);
      const isToday = date.toDateString() === today.toDateString();
      const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();

      return (
        <div
          key={day}
          className={`min-h-20 p-2 border border-gray-200 cursor-pointer hover:bg-gray-50 ${
            isToday ? 'bg-blue-50 border-blue-300' : ''
          } ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
          onClick={() => setSelectedDate(date)}
        >
          <div className={`text-sm font-medium mb-1 ${isToday ? 'text-blue-600' : ''}`}>
            {day}
          </div>
          <div className="space-y-1">
            {dayBookings.slice(0, 2).map((booking, index) => (
              <div
                key={index}
                className={`text-xs p-1 rounded ${
                  booking.status === 'Approved' ? 'bg-green-100 text-green-800' :
                  booking.status === 'Pending' ? 'bg-orange-100 text-orange-800' :
                  'bg-gray-100 text-gray-800'
                }`}
              >
                {booking.facilityName.split(' ')[0]}
              </div>
            ))}
            {dayBookings.length > 2 && (
              <div className="text-xs text-gray-500">+{dayBookings.length - 2} more</div>
            )}
          </div>
        </div>
      );
    };

    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Facility Booking Calendar</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="font-medium">
                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
              <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-0 border border-gray-200">
            {days.map(day => (
              <div key={day} className="p-3 bg-gray-50 border-b border-gray-200 text-center font-medium text-sm">
                {day}
              </div>
            ))}
            {Array.from({ length: firstDayOfMonth }, (_, i) => (
              <div key={`empty-${i}`} className="min-h-20 border border-gray-200 bg-gray-25"></div>
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => renderCalendarDay(i + 1))}
          </div>
          
          {selectedDate && (
            <div className="mt-6">
              <h4 className="font-medium mb-3">
                Bookings for {selectedDate.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h4>
              <div className="space-y-2">
                {getBookingsForDate(selectedDate).length === 0 ? (
                  <p className="text-gray-500">No bookings for this date</p>
                ) : (
                  getBookingsForDate(selectedDate).map(booking => (
                    <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        {React.createElement(getFacilityIcon(booking.facilityId), { className: "h-5 w-5" })}
                        <div>
                          <p className="font-medium">{booking.facilityName}</p>
                          <p className="text-sm text-gray-600">{booking.timeSlot} • {booking.resident}</p>
                        </div>
                      </div>
                      {getStatusBadge(booking.status)}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <MapPin className="h-6 w-6" />
            Facility Booking
          </h1>
          <p className="text-muted-foreground">Manage facility bookings and approvals</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Booking
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Booking</DialogTitle>
              <DialogDescription>Fill in the details to create a new booking request.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="facility">Facility</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select facility" />
                    </SelectTrigger>
                    <SelectContent>
                      {facilities.map(facility => (
                        <SelectItem key={facility.id} value={facility.id}>
                          {facility.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bookingDate">Date</Label>
                  <Input id="bookingDate" type="date" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeSlot">Time Slot</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map(slot => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="resident">Resident Details</Label>
                  <Input id="resident" placeholder="Name - Flat No." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+91 9876543210" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose</Label>
                  <Input id="purpose" placeholder="e.g., Birthday Party" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guests">Expected Guests</Label>
                  <Input id="guests" type="number" placeholder="0" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="requirements">Special Requirements</Label>
                <Textarea id="requirements" placeholder="Any special requirements or notes..." rows={3} />
              </div>

              <div className="flex gap-2 pt-4">
                <Button className="flex-1">Submit Booking Request</Button>
                <Button variant="outline" className="flex-1">Save as Draft</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {facilityStats.map((stat, index) => {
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

      {/* Facility Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {facilities.map(facility => {
          const IconComponent = facility.icon;
          const facilityBookings = mockBookings.filter(b => b.facilityId === facility.id);
          const activeBookings = facilityBookings.filter(b => b.status === 'Approved').length;
          
          return (
            <Card key={facility.id} className={facility.color}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <IconComponent className="h-8 w-8" />
                  <Badge variant="outline">{activeBookings} Active</Badge>
                </div>
                <h3 className="font-medium mb-1">{facility.name}</h3>
                <p className="text-sm text-muted-foreground">{facility.capacity}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tabs for different views */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
          <TabsTrigger value="bookings">All Bookings</TabsTrigger>
          <TabsTrigger value="pending">Pending Approval</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="space-y-6">
          <CalendarView />
        </TabsContent>

        <TabsContent value="bookings" className="space-y-4">
          {/* Search and Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 flex items-center gap-2">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by resident, purpose, or facility..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={filterFacility} onValueChange={setFilterFacility}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Facilities" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Facilities</SelectItem>
                    {facilities.map(facility => (
                      <SelectItem key={facility.id} value={facility.id}>
                        {facility.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bookings Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Bookings ({filteredBookings.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Facility</TableHead>
                    <TableHead>Resident</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Purpose</TableHead>
                    <TableHead>Guests</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBookings.map((booking) => {
                    const IconComponent = getFacilityIcon(booking.facilityId);
                    return (
                      <TableRow key={booking.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <IconComponent className="h-4 w-4" />
                            <span>{booking.facilityName}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{booking.resident}</p>
                            <p className="text-sm text-gray-600">{booking.phone}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{booking.date}</p>
                            <p className="text-sm text-gray-600">{booking.timeSlot}</p>
                          </div>
                        </TableCell>
                        <TableCell>{booking.purpose}</TableCell>
                        <TableCell>{booking.guests}</TableCell>
                        <TableCell>{getStatusBadge(booking.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            {booking.status === 'Pending' && (
                              <>
                                <Button variant="ghost" size="sm" className="text-green-600">
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                  Approve
                                </Button>
                                <Button variant="ghost" size="sm" className="text-red-600">
                                  <XCircle className="h-4 w-4 mr-1" />
                                  Reject
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Pending Approvals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockBookings.filter(b => b.status === 'Pending').map(booking => (
                  <Card key={booking.id} className="border border-orange-200">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {React.createElement(getFacilityIcon(booking.facilityId), { className: "h-5 w-5" })}
                            <h4 className="font-medium">{booking.facilityName}</h4>
                            {getStatusBadge(booking.status)}
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p><span className="font-medium">Resident:</span> {booking.resident}</p>
                              <p><span className="font-medium">Phone:</span> {booking.phone}</p>
                              <p><span className="font-medium">Purpose:</span> {booking.purpose}</p>
                            </div>
                            <div>
                              <p><span className="font-medium">Date:</span> {booking.date}</p>
                              <p><span className="font-medium">Time:</span> {booking.timeSlot}</p>
                              <p><span className="font-medium">Guests:</span> {booking.guests}</p>
                            </div>
                          </div>
                          {booking.specialRequirements && (
                            <div className="mt-2">
                              <p className="text-sm"><span className="font-medium">Special Requirements:</span> {booking.specialRequirements}</p>
                            </div>
                          )}
                          {hasBookingConflict(booking.facilityId, booking.date, booking.timeSlot, booking.id) && (
                            <div className="mt-2 flex items-center gap-1 text-red-600">
                              <AlertTriangle className="h-4 w-4" />
                              <span className="text-sm">Booking conflict detected</span>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2 ml-4">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Facility Utilization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {facilities.map(facility => {
                    const bookings = mockBookings.filter(b => b.facilityId === facility.id);
                    const utilization = Math.floor(Math.random() * 40) + 60; // Mock data
                    return (
                      <div key={facility.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {React.createElement(facility.icon, { className: "h-4 w-4" })}
                          <span>{facility.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${utilization}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{utilization}%</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold">156</p>
                      <p className="text-sm text-gray-600">Total Bookings</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold">₹12,500</p>
                      <p className="text-sm text-gray-600">Revenue</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold">142</p>
                      <p className="text-sm text-gray-600">Approved</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold">6</p>
                      <p className="text-sm text-gray-600">Rejected</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Peak Usage Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {timeSlots.slice(0, 4).map((slot, index) => (
                  <div key={slot} className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium">{slot}</p>
                    <p className="text-sm text-gray-600">{Math.floor(Math.random() * 20) + 5} bookings</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}