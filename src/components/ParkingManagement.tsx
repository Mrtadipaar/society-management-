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
  Car, Truck, Bike, MapPin, Clock, DollarSign, AlertTriangle,
  Plus, Eye, Edit, Search, Filter, Download, Settings,
  CheckCircle, XCircle, Timer, Calendar, User, Phone,
  Building, ParkingCircle, Navigation, Fuel, Zap, Shield,
  TrendingUp, TrendingDown, Activity, Bell, Camera,
  CreditCard, Receipt, Ban, CheckCheck, RotateCcw
} from 'lucide-react';
import { Area, AreaChart, Scatter, ScatterChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Cell } from 'recharts';

interface ParkingSlot {
  id: string;
  number: string;
  type: 'Regular' | 'Compact' | 'EV' | 'Disabled' | 'Visitor';
  status: 'Occupied' | 'Available' | 'Reserved' | 'Maintenance' | 'Blocked';
  floor: string;
  section: string;
  vehicleNumber?: string;
  ownerName?: string;
  ownerFlat?: string;
  occupiedSince?: string;
  reservedUntil?: string;
  monthlyRate?: number;
  isAssigned: boolean;
}

interface Vehicle {
  id: string;
  vehicleNumber: string;
  ownerName: string;
  ownerFlat: string;
  ownerPhone: string;
  vehicleType: 'Car' | 'SUV' | 'Bike' | 'Truck';
  model: string;
  color: string;
  registrationDate: string;
  parkingSlot?: string;
  isActive: boolean;
  monthlyFee: number;
}

interface ParkingViolation {
  id: string;
  vehicleNumber: string;
  violationType: 'Unauthorized Parking' | 'Overstay' | 'Wrong Slot' | 'Blocking' | 'No Payment';
  location: string;
  timestamp: string;
  status: 'Open' | 'Resolved' | 'Pending';
  fine: number;
  description: string;
  reportedBy: string;
}

export function ParkingManagement() {
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);
  const [isSlotDetailOpen, setIsSlotDetailOpen] = useState(false);
  const [isVehicleRegisterOpen, setIsVehicleRegisterOpen] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState('Ground');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data
  const parkingStats = {
    totalSlots: 150,
    occupiedSlots: 127,
    availableSlots: 23,
    reservedSlots: 12,
    maintenanceSlots: 3,
    revenueToday: 4850,
    revenueMonth: 142500,
    violations: 8
  };

  // Revenue trend data for area chart
  const revenueData = [
    { day: 'Mon', revenue: 4200, occupancy: 85 },
    { day: 'Tue', revenue: 4650, occupancy: 92 },
    { day: 'Wed', revenue: 4100, occupancy: 78 },
    { day: 'Thu', revenue: 5200, occupancy: 98 },
    { day: 'Fri', revenue: 4850, occupancy: 89 },
    { day: 'Sat', revenue: 3800, occupancy: 72 },
    { day: 'Sun', revenue: 3950, occupancy: 75 }
  ];

  // Duration analysis scatter plot data
  const durationData = [
    { duration: 2, frequency: 15, size: 8 },
    { duration: 4, frequency: 23, size: 12 },
    { duration: 6, frequency: 31, size: 16 },
    { duration: 8, frequency: 45, size: 24 },
    { duration: 10, frequency: 38, size: 20 },
    { duration: 12, frequency: 28, size: 14 },
    { duration: 14, frequency: 18, size: 10 },
    { duration: 16, frequency: 12, size: 6 }
  ];

  const mockSlots: ParkingSlot[] = [
    // Ground Floor - Section A
    ...Array.from({ length: 20 }, (_, i) => ({
      id: `GA${i + 1}`,
      number: `GA${String(i + 1).padStart(2, '0')}`,
      type: i < 2 ? 'Disabled' : i < 5 ? 'EV' : i < 15 ? 'Regular' : 'Compact' as const,
      status: i % 4 === 0 ? 'Available' : i % 4 === 1 ? 'Occupied' : i % 4 === 2 ? 'Reserved' : 'Occupied' as const,
      floor: 'Ground',
      section: 'A',
      vehicleNumber: i % 4 !== 0 ? `MH12AB${1000 + i}` : undefined,
      ownerName: i % 4 !== 0 ? `Owner ${i + 1}` : undefined,
      ownerFlat: i % 4 !== 0 ? `A-${100 + i}` : undefined,
      occupiedSince: i % 4 !== 0 ? '2024-12-15 08:30:00' : undefined,
      monthlyRate: i < 2 ? 0 : i < 5 ? 2500 : 2000,
      isAssigned: i % 4 !== 0
    })),
    // First Floor - Section B
    ...Array.from({ length: 25 }, (_, i) => ({
      id: `FB${i + 1}`,
      number: `FB${String(i + 1).padStart(2, '0')}`,
      type: i < 3 ? 'Visitor' : i < 8 ? 'EV' : i < 20 ? 'Regular' : 'Compact' as const,
      status: i % 5 === 0 ? 'Available' : i % 5 === 1 ? 'Occupied' : i % 5 === 2 ? 'Reserved' : i % 5 === 3 ? 'Occupied' : 'Maintenance' as const,
      floor: 'First',
      section: 'B',
      vehicleNumber: i % 5 !== 0 && i % 5 !== 4 ? `MH12CD${2000 + i}` : undefined,
      ownerName: i % 5 !== 0 && i % 5 !== 4 ? `Owner ${i + 21}` : undefined,
      ownerFlat: i % 5 !== 0 && i % 5 !== 4 ? `B-${200 + i}` : undefined,
      occupiedSince: i % 5 !== 0 && i % 5 !== 4 ? '2024-12-15 09:15:00' : undefined,
      monthlyRate: i < 3 ? 150 : i < 8 ? 2500 : 2000,
      isAssigned: i % 5 !== 0 && i % 5 !== 4
    }))
  ];

  const mockVehicles: Vehicle[] = [
    {
      id: '1',
      vehicleNumber: 'MH12AB1234',
      ownerName: 'Rajesh Kumar',
      ownerFlat: 'A-101',
      ownerPhone: '+91 9876543210',
      vehicleType: 'Car',
      model: 'Honda City',
      color: 'White',
      registrationDate: '2024-01-15',
      parkingSlot: 'GA05',
      isActive: true,
      monthlyFee: 2000
    },
    {
      id: '2',
      vehicleNumber: 'MH14CD5678',
      ownerName: 'Priya Sharma',
      ownerFlat: 'B-205',
      ownerPhone: '+91 9876543211',
      vehicleType: 'SUV',
      model: 'Hyundai Creta',
      color: 'Red',
      registrationDate: '2024-02-20',
      parkingSlot: 'FB12',
      isActive: true,
      monthlyFee: 2500
    },
    {
      id: '3',
      vehicleNumber: 'MH20EF9012',
      ownerName: 'Amit Patel',
      ownerFlat: 'C-302',
      ownerPhone: '+91 9876543212',
      vehicleType: 'Bike',
      model: 'Royal Enfield',
      color: 'Black',
      registrationDate: '2024-03-10',
      isActive: true,
      monthlyFee: 800
    }
  ];

  const mockViolations: ParkingViolation[] = [
    {
      id: '1',
      vehicleNumber: 'MH15GH3456',
      violationType: 'Unauthorized Parking',
      location: 'Visitor Slot FB02',
      timestamp: '2024-12-15 14:30:00',
      status: 'Open',
      fine: 500,
      description: 'Resident vehicle parked in visitor slot without permission',
      reportedBy: 'Security Guard'
    },
    {
      id: '2',
      vehicleNumber: 'MH12AB1111',
      violationType: 'Overstay',
      location: 'GA15',
      timestamp: '2024-12-15 10:00:00',
      status: 'Pending',
      fine: 200,
      description: 'Vehicle exceeded maximum parking duration of 24 hours',
      reportedBy: 'System Alert'
    }
  ];

  const getSlotStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-500 hover:bg-green-600';
      case 'Occupied': return 'bg-red-500 hover:bg-red-600';
      case 'Reserved': return 'bg-orange-500 hover:bg-orange-600';
      case 'Maintenance': return 'bg-gray-500 hover:bg-gray-600';
      case 'Blocked': return 'bg-purple-500 hover:bg-purple-600';
      default: return 'bg-gray-400';
    }
  };

  const getSlotTypeIcon = (type: string) => {
    switch (type) {
      case 'EV': return <Zap className="h-3 w-3 text-yellow-400" />;
      case 'Disabled': return <Shield className="h-3 w-3 text-blue-400" />;
      case 'Visitor': return <User className="h-3 w-3 text-purple-400" />;
      case 'Compact': return <Car className="h-3 w-3 text-green-400" />;
      default: return <Car className="h-3 w-3 text-white" />;
    }
  };

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case 'Car': return <Car className="h-5 w-5" />;
      case 'SUV': return <Truck className="h-5 w-5" />;
      case 'Bike': return <Bike className="h-5 w-5" />;
      case 'Truck': return <Truck className="h-5 w-5" />;
      default: return <Car className="h-5 w-5" />;
    }
  };

  const handleSlotClick = (slot: ParkingSlot) => {
    setSelectedSlot(slot);
    setIsSlotDetailOpen(true);
  };

  const filteredSlots = mockSlots.filter(slot => 
    slot.floor === selectedFloor &&
    (slot.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
     slot.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     slot.ownerName?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const formatDuration = (since: string) => {
    const now = new Date();
    const start = new Date(since);
    const diffHours = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60));
    const diffMinutes = Math.floor(((now.getTime() - start.getTime()) % (1000 * 60 * 60)) / (1000 * 60));
    return `${diffHours}h ${diffMinutes}m`;
  };

  const occupancyPercentage = Math.round((parkingStats.occupiedSlots / parkingStats.totalSlots) * 100);

  return (
    <div className="space-y-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 min-h-full p-6 -m-6 text-white">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold flex items-center gap-3 text-white">
            <div className="p-2 bg-orange-500 rounded-lg">
              <ParkingCircle className="h-8 w-8 text-white" />
            </div>
            Smart Parking Hub
          </h1>
          <p className="text-slate-300 mt-1">Manage parking slots and vehicle registrations</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="bg-slate-700 border-slate-600 text-slate-200 hover:bg-slate-600">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button variant="outline" size="sm" className="bg-slate-700 border-slate-600 text-slate-200 hover:bg-slate-600">
            <Receipt className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Dialog open={isVehicleRegisterOpen} onOpenChange={setIsVehicleRegisterOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white shadow-md">
                <Plus className="h-4 w-4 mr-2" />
                Register Vehicle
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] bg-slate-800 border-slate-600 text-white">
              <DialogHeader>
                <DialogTitle className="text-white">Register New Vehicle</DialogTitle>
                <DialogDescription className="text-slate-300">
                  Register a new vehicle for parking allocation.
                </DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vehicleNumber" className="text-slate-200">Vehicle Number</Label>
                    <Input id="vehicleNumber" placeholder="MH12AB1234" className="bg-slate-700 border-slate-600 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicleType" className="text-slate-200">Vehicle Type</Label>
                    <Select>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-slate-600">
                        <SelectItem value="car">Car</SelectItem>
                        <SelectItem value="suv">SUV</SelectItem>
                        <SelectItem value="bike">Bike</SelectItem>
                        <SelectItem value="truck">Truck</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ownerName" className="text-slate-200">Owner Name</Label>
                    <Input id="ownerName" placeholder="Full name" className="bg-slate-700 border-slate-600 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ownerFlat" className="text-slate-200">Flat Number</Label>
                    <Input id="ownerFlat" placeholder="A-101" className="bg-slate-700 border-slate-600 text-white" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="model" className="text-slate-200">Vehicle Model</Label>
                    <Input id="model" placeholder="Honda City" className="bg-slate-700 border-slate-600 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color" className="text-slate-200">Color</Label>
                    <Input id="color" placeholder="Red" className="bg-slate-700 border-slate-600 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-slate-200">Contact Number</Label>
                  <Input id="phone" placeholder="+91 9876543210" className="bg-slate-700 border-slate-600 text-white" />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsVehicleRegisterOpen(false)} className="bg-slate-700 border-slate-600 text-slate-200">
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-orange-600 hover:bg-orange-700">Register Vehicle</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Parking Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Slots</p>
                <p className="text-2xl font-bold text-white">{parkingStats.totalSlots}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1">
                    <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                    <span className="text-xs text-slate-400">{parkingStats.occupiedSlots} Occupied</span>
                  </div>
                </div>
              </div>
              <Building className="h-8 w-8 text-slate-400" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-slate-800 border-slate-700 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Occupancy Rate</p>
                <p className="text-2xl font-bold text-orange-400">{occupancyPercentage}%</p>
                <Progress value={occupancyPercentage} className="mt-2 h-2 bg-slate-700" />
              </div>
              <Activity className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Available Slots</p>
                <p className="text-2xl font-bold text-green-400">{parkingStats.availableSlots}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingDown className="h-3 w-3 text-green-400" />
                  <span className="text-xs text-green-400">Real-time</span>
                </div>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Revenue Today</p>
                <p className="text-2xl font-bold text-blue-400">₹{parkingStats.revenueToday.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-3 w-3 text-blue-400" />
                  <span className="text-xs text-blue-400">+8.5%</span>
                </div>
              </div>
              <DollarSign className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="parking-layout" className="space-y-6">
        <TabsList className="bg-slate-800 border-slate-700">
          <TabsTrigger value="parking-layout" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white text-slate-300">Parking Layout</TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white text-slate-300">Analytics</TabsTrigger>
          <TabsTrigger value="vehicles" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white text-slate-300">Vehicle Registry</TabsTrigger>
          <TabsTrigger value="violations" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white text-slate-300">Violations</TabsTrigger>
        </TabsList>

        <TabsContent value="parking-layout" className="space-y-6">
          {/* Floor Selection and Search */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="flex items-center gap-4">
                  <Label className="text-slate-200">Floor:</Label>
                  <Select value={selectedFloor} onValueChange={setSelectedFloor}>
                    <SelectTrigger className="w-40 bg-slate-700 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      <SelectItem value="Ground">Ground Floor</SelectItem>
                      <SelectItem value="First">First Floor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search slots, vehicles, or owners..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 bg-green-500 rounded"></div>
                    <span className="text-slate-300">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 bg-red-500 rounded"></div>
                    <span className="text-slate-300">Occupied</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 bg-orange-500 rounded"></div>
                    <span className="text-slate-300">Reserved</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Parking Grid Layout */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <MapPin className="h-5 w-5 text-orange-400" />
                {selectedFloor} Floor - Section {selectedFloor === 'Ground' ? 'A' : 'B'}
              </CardTitle>
              <CardDescription className="text-slate-400">
                Interactive parking slot layout - Click on any slot for details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-3">
                {filteredSlots.map((slot) => (
                  <div
                    key={slot.id}
                    onClick={() => handleSlotClick(slot)}
                    className={`
                      relative aspect-square rounded-lg cursor-pointer transition-all duration-200 transform hover:scale-105 border-2
                      ${getSlotStatusColor(slot.status)} 
                      ${slot.status === 'Available' ? 'border-green-400' : 
                        slot.status === 'Occupied' ? 'border-red-400' : 
                        slot.status === 'Reserved' ? 'border-orange-400' : 'border-gray-400'}
                    `}
                    title={`${slot.number} - ${slot.status} ${slot.vehicleNumber ? `(${slot.vehicleNumber})` : ''}`}
                  >
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-1">
                      <div className="flex items-center justify-center mb-1">
                        {getSlotTypeIcon(slot.type)}
                      </div>
                      <span className="text-xs font-semibold text-white truncate w-full text-center">
                        {slot.number}
                      </span>
                      {slot.vehicleNumber && (
                        <span className="text-xs text-white/80 truncate w-full text-center">
                          {slot.vehicleNumber.slice(-4)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Legend */}
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-yellow-400" />
                  <span>EV Charging</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-blue-400" />
                  <span>Disabled Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-purple-400" />
                  <span>Visitor Parking</span>
                </div>
                <div className="flex items-center gap-2">
                  <Car className="h-4 w-4 text-green-400" />
                  <span>Compact</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4">
                <h3 className="font-semibold text-white mb-3">Current Floor Status</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Slots:</span>
                    <span className="text-white">{filteredSlots.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Available:</span>
                    <span className="text-green-400">{filteredSlots.filter(s => s.status === 'Available').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Occupied:</span>
                    <span className="text-red-400">{filteredSlots.filter(s => s.status === 'Occupied').length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4">
                <h3 className="font-semibold text-white mb-3">Recent Activity</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-green-400">
                    <CheckCircle className="h-3 w-3" />
                    <span>GA15 - Vehicle Exited</span>
                  </div>
                  <div className="flex items-center gap-2 text-red-400">
                    <Car className="h-3 w-3" />
                    <span>FB08 - New Entry</span>
                  </div>
                  <div className="flex items-center gap-2 text-orange-400">
                    <Timer className="h-3 w-3" />
                    <span>GA03 - Reserved</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-4">
                <h3 className="font-semibold text-white mb-3">Alerts</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-orange-400 text-sm">
                    <AlertTriangle className="h-3 w-3" />
                    <span>3 slots need maintenance</span>
                  </div>
                  <div className="flex items-center gap-2 text-red-400 text-sm">
                    <Ban className="h-3 w-3" />
                    <span>2 parking violations</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-400 text-sm">
                    <Bell className="h-3 w-3" />
                    <span>5 reservations expiring today</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Revenue Analytics */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Revenue & Occupancy Trends</CardTitle>
              <CardDescription className="text-slate-400">Weekly revenue and occupancy analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="day" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#94a3b8' }}
                    />
                    <YAxis 
                      yAxisId="revenue"
                      orientation="left"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#f97316' }}
                    />
                    <YAxis 
                      yAxisId="occupancy"
                      orientation="right"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#3b82f6' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1e293b', 
                        border: '1px solid #475569',
                        borderRadius: '8px',
                        color: '#ffffff'
                      }}
                    />
                    <Legend />
                    <Area
                      yAxisId="revenue"
                      type="monotone"
                      dataKey="revenue"
                      stroke="#f97316"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                      name="Revenue (₹)"
                    />
                    <Area
                      yAxisId="occupancy"
                      type="monotone"
                      dataKey="occupancy"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      strokeDasharray="5 5"
                      fillOpacity={1}
                      fill="url(#colorOccupancy)"
                      name="Occupancy (%)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Parking Duration Analysis */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Parking Duration Analysis</CardTitle>
                <CardDescription className="text-slate-400">Duration vs frequency scatter plot</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart data={durationData}>
                      <XAxis 
                        dataKey="duration" 
                        name="Duration (hours)" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#94a3b8' }}
                      />
                      <YAxis 
                        dataKey="frequency" 
                        name="Frequency" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#94a3b8' }}
                      />
                      <Tooltip 
                        cursor={{strokeDasharray: '3 3'}}
                        contentStyle={{ 
                          backgroundColor: '#1e293b', 
                          border: '1px solid #475569',
                          borderRadius: '8px',
                          color: '#ffffff'
                        }}
                        formatter={(value, name) => [
                          `${value}${name === 'duration' ? ' hours' : ' vehicles'}`, 
                          name === 'duration' ? 'Duration' : 'Frequency'
                        ]}
                      />
                      <Scatter dataKey="frequency" fill="#10b981">
                        {durationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill="#10b981" />
                        ))}
                      </Scatter>
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Peak Hours Heatmap */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Peak Hours Heat Map</CardTitle>
                <CardDescription className="text-slate-400">Occupancy intensity by hour and day</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, dayIndex) => (
                    <div key={day} className="flex items-center gap-2">
                      <span className="text-sm text-slate-400 w-8">{day}</span>
                      <div className="flex gap-1 flex-1">
                        {Array.from({ length: 24 }, (_, hour) => {
                          const intensity = Math.random() * 100;
                          return (
                            <div
                              key={hour}
                              className="flex-1 h-4 rounded-sm"
                              style={{
                                backgroundColor: `rgba(${intensity > 70 ? '239, 68, 68' : 
                                  intensity > 40 ? '251, 146, 60' : '34, 197, 94'}, ${intensity / 100})`
                              }}
                              title={`${day} ${hour}:00 - ${Math.round(intensity)}% occupied`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-4">
                  <span>12 AM</span>
                  <span>6 AM</span>
                  <span>12 PM</span>
                  <span>6 PM</span>
                  <span>11 PM</span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400 mt-2">
                  <span>Low Activity</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 bg-green-500 rounded opacity-30"></div>
                    <div className="w-3 h-3 bg-orange-500 rounded opacity-60"></div>
                    <div className="w-3 h-3 bg-red-500 rounded opacity-90"></div>
                  </div>
                  <span>High Activity</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="vehicles" className="space-y-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Registered Vehicles</CardTitle>
              <CardDescription className="text-slate-400">Complete vehicle registry and parking assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700 hover:bg-slate-700">
                    <TableHead className="text-slate-300">Vehicle</TableHead>
                    <TableHead className="text-slate-300">Owner</TableHead>
                    <TableHead className="text-slate-300">Contact</TableHead>
                    <TableHead className="text-slate-300">Parking Slot</TableHead>
                    <TableHead className="text-slate-300">Monthly Fee</TableHead>
                    <TableHead className="text-slate-300">Status</TableHead>
                    <TableHead className="text-slate-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockVehicles.map((vehicle) => (
                    <TableRow key={vehicle.id} className="border-slate-700 hover:bg-slate-700/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-700 rounded">
                            {getVehicleIcon(vehicle.vehicleType)}
                          </div>
                          <div>
                            <p className="font-medium text-white">{vehicle.vehicleNumber}</p>
                            <p className="text-sm text-slate-400">{vehicle.model} • {vehicle.color}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-white">{vehicle.ownerName}</p>
                          <p className="text-sm text-slate-400">{vehicle.ownerFlat}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3 text-slate-400" />
                          <span className="text-slate-300">{vehicle.ownerPhone}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-orange-400" />
                          <span className="text-white">{vehicle.parkingSlot || 'Not Assigned'}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-green-400">₹{vehicle.monthlyFee}</TableCell>
                      <TableCell>
                        <Badge className={vehicle.isActive ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}>
                          {vehicle.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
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

        <TabsContent value="violations" className="space-y-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Ban className="h-5 w-5 text-red-400" />
                Parking Violations
              </CardTitle>
              <CardDescription className="text-slate-400">Track and manage parking violations and fines</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700 hover:bg-slate-700">
                    <TableHead className="text-slate-300">Vehicle</TableHead>
                    <TableHead className="text-slate-300">Violation Type</TableHead>
                    <TableHead className="text-slate-300">Location</TableHead>
                    <TableHead className="text-slate-300">Time</TableHead>
                    <TableHead className="text-slate-300">Fine</TableHead>
                    <TableHead className="text-slate-300">Status</TableHead>
                    <TableHead className="text-slate-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockViolations.map((violation) => (
                    <TableRow key={violation.id} className="border-slate-700 hover:bg-slate-700/50">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Car className="h-4 w-4 text-red-400" />
                          <span className="text-white">{violation.vehicleNumber}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-orange-400" />
                          <span className="text-slate-300">{violation.violationType}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          <span className="text-slate-300">{violation.location}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-300">
                        {new Date(violation.timestamp).toLocaleString()}
                      </TableCell>
                      <TableCell className="text-red-400">₹{violation.fine}</TableCell>
                      <TableCell>
                        <Badge className={
                          violation.status === 'Open' ? 'bg-red-600 text-white' :
                          violation.status === 'Pending' ? 'bg-orange-600 text-white' :
                          'bg-green-600 text-white'
                        }>
                          {violation.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                            <Eye className="h-4 w-4" />
                          </Button>
                          {violation.status !== 'Resolved' && (
                            <Button variant="ghost" size="sm" className="text-green-400 hover:text-green-300">
                              <CheckCheck className="h-4 w-4" />
                            </Button>
                          )}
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

      {/* Slot Detail Dialog */}
      <Dialog open={isSlotDetailOpen} onOpenChange={setIsSlotDetailOpen}>
        <DialogContent className="sm:max-w-[600px] bg-slate-800 border-slate-600 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-white">
              <ParkingCircle className="h-5 w-5 text-orange-400" />
              Parking Slot Details
            </DialogTitle>
          </DialogHeader>
          {selectedSlot && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-slate-400">Slot Number</Label>
                  <p className="text-xl font-semibold text-white">{selectedSlot.number}</p>
                </div>
                <div>
                  <Label className="text-sm text-slate-400">Status</Label>
                  <Badge className={
                    selectedSlot.status === 'Available' ? 'bg-green-600 text-white' :
                    selectedSlot.status === 'Occupied' ? 'bg-red-600 text-white' :
                    selectedSlot.status === 'Reserved' ? 'bg-orange-600 text-white' :
                    'bg-gray-600 text-white'
                  }>
                    {selectedSlot.status}
                  </Badge>
                </div>
              </div>

              <Separator className="bg-slate-700" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-slate-400">Type</Label>
                  <div className="flex items-center gap-2">
                    {getSlotTypeIcon(selectedSlot.type)}
                    <span className="text-white">{selectedSlot.type}</span>
                  </div>
                </div>
                <div>
                  <Label className="text-sm text-slate-400">Location</Label>
                  <p className="text-white">{selectedSlot.floor} Floor, Section {selectedSlot.section}</p>
                </div>
              </div>

              {selectedSlot.vehicleNumber && (
                <>
                  <Separator className="bg-slate-700" />
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm text-slate-400">Vehicle Number</Label>
                        <p className="text-white">{selectedSlot.vehicleNumber}</p>
                      </div>
                      <div>
                        <Label className="text-sm text-slate-400">Owner</Label>
                        <p className="text-white">{selectedSlot.ownerName}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm text-slate-400">Flat Number</Label>
                        <p className="text-white">{selectedSlot.ownerFlat}</p>
                      </div>
                      <div>
                        <Label className="text-sm text-slate-400">Occupied Since</Label>
                        <p className="text-white">
                          {selectedSlot.occupiedSince && formatDuration(selectedSlot.occupiedSince)}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div>
                <Label className="text-sm text-slate-400">Monthly Rate</Label>
                <p className="text-green-400 text-xl">₹{selectedSlot.monthlyRate}</p>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsSlotDetailOpen(false)} className="bg-slate-700 border-slate-600 text-slate-200">
                  Close
                </Button>
                {selectedSlot.status === 'Available' && (
                  <Button className="bg-orange-600 hover:bg-orange-700">Assign Vehicle</Button>
                )}
                {selectedSlot.status === 'Occupied' && (
                  <Button className="bg-blue-600 hover:bg-blue-700">Mark as Available</Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}