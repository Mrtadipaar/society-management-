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
import { Separator } from './ui/separator';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Column } from 'recharts';
import { Users, Search, Phone, Mail, MapPin, Building, Download, UserCheck, Home, Briefcase, Baby } from 'lucide-react';

interface Resident {
  id: string;
  flatNumber: string;
  building: string;
  floor: number;
  ownerName: string;
  tenantName?: string;
  familySize: number;
  adults: number;
  children: number;
  phoneNumber: string;
  email: string;
  occupation?: string;
  emergencyContact: string;
  moveInDate: string;
  status: 'Owner' | 'Tenant';
  parkingSlot?: string;
}

const mockResidents: Resident[] = [
  {
    id: '1',
    flatNumber: 'A-101',
    building: 'Tower A',
    floor: 1,
    ownerName: 'Rajesh Kumar',
    familySize: 4,
    adults: 2,
    children: 2,
    phoneNumber: '+91 9876543210',
    email: 'rajesh.kumar@email.com',
    occupation: 'Software Engineer',
    emergencyContact: '+91 9876543211',
    moveInDate: '2023-01-15',
    status: 'Owner',
    parkingSlot: 'A-01'
  },
  {
    id: '2',
    flatNumber: 'A-102',
    building: 'Tower A',
    floor: 1,
    ownerName: 'Priya Sharma',
    tenantName: 'Amit Singh',
    familySize: 3,
    adults: 2,
    children: 1,
    phoneNumber: '+91 9876543212',
    email: 'amit.singh@email.com',
    occupation: 'Marketing Manager',
    emergencyContact: '+91 9876543213',
    moveInDate: '2023-03-20',
    status: 'Tenant',
    parkingSlot: 'A-02'
  },
  {
    id: '3',
    flatNumber: 'A-201',
    building: 'Tower A',
    floor: 2,
    ownerName: 'Sunil Gupta',
    familySize: 2,
    adults: 2,
    children: 0,
    phoneNumber: '+91 9876543214',
    email: 'sunil.gupta@email.com',
    occupation: 'Doctor',
    emergencyContact: '+91 9876543215',
    moveInDate: '2022-08-10',
    status: 'Owner'
  },
  {
    id: '4',
    flatNumber: 'B-101',
    building: 'Tower B',
    floor: 1,
    ownerName: 'Meera Jain',
    tenantName: 'Kavya Reddy',
    familySize: 4,
    adults: 2,
    children: 2,
    phoneNumber: '+91 9876543216',
    email: 'kavya.reddy@email.com',
    occupation: 'Teacher',
    emergencyContact: '+91 9876543217',
    moveInDate: '2023-05-12',
    status: 'Tenant',
    parkingSlot: 'B-01'
  },
  {
    id: '5',
    flatNumber: 'B-102',
    building: 'Tower B',
    floor: 1,
    ownerName: 'Vikram Singh',
    familySize: 5,
    adults: 2,
    children: 3,
    phoneNumber: '+91 9876543218',
    email: 'vikram.singh@email.com',
    occupation: 'Business Owner',
    emergencyContact: '+91 9876543219',
    moveInDate: '2022-12-01',
    status: 'Owner',
    parkingSlot: 'B-02'
  },
  {
    id: '6',
    flatNumber: 'B-201',
    building: 'Tower B',
    floor: 2,
    ownerName: 'Anita Verma',
    tenantName: 'Rohit Kumar',
    familySize: 3,
    adults: 2,
    children: 1,
    phoneNumber: '+91 9876543220',
    email: 'rohit.kumar@email.com',
    occupation: 'Architect',
    emergencyContact: '+91 9876543221',
    moveInDate: '2023-07-18',
    status: 'Tenant'
  },
  {
    id: '7',
    flatNumber: 'C-101',
    building: 'Tower C',
    floor: 1,
    ownerName: 'Deepak Agarwal',
    familySize: 2,
    adults: 2,
    children: 0,
    phoneNumber: '+91 9876543222',
    email: 'deepak.agarwal@email.com',
    occupation: 'CA',
    emergencyContact: '+91 9876543223',
    moveInDate: '2022-10-25',
    status: 'Owner',
    parkingSlot: 'C-01'
  },
  {
    id: '8',
    flatNumber: 'C-102',
    building: 'Tower C',
    floor: 1,
    ownerName: 'Sunita Rao',
    familySize: 6,
    adults: 4,
    children: 2,
    phoneNumber: '+91 9876543224',
    email: 'sunita.rao@email.com',
    occupation: 'Retired',
    emergencyContact: '+91 9876543225',
    moveInDate: '2022-06-15',
    status: 'Owner'
  }
];

const floorData = [
  { floor: 'Ground Floor', count: 0 },
  { floor: 'Floor 1', count: 5 },
  { floor: 'Floor 2', count: 2 },
  { floor: 'Floor 3', count: 1 }
];

const buildingData = [
  { building: 'Tower A', residents: 3, families: 3 },
  { building: 'Tower B', residents: 3, families: 3 },
  { building: 'Tower C', residents: 2, families: 2 }
];

const statusData = [
  { name: 'Owners', value: 5, color: '#F97316' },
  { name: 'Tenants', value: 3, color: '#FB923C' }
];

const COLORS = ['#F97316', '#FB923C', '#FD7C2E', '#FEA54F', '#FED7AA'];

export function ResidentDirectory() {
  const [residents, setResidents] = useState<Resident[]>(mockResidents);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState<string>('all');
  const [selectedFloor, setSelectedFloor] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'list' | 'cards'>('cards');

  const filteredResidents = residents.filter(resident => {
    const matchesSearch = resident.flatNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resident.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (resident.tenantName && resident.tenantName.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         resident.phoneNumber.includes(searchTerm) ||
                         resident.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBuilding = selectedBuilding === 'all' || resident.building === selectedBuilding;
    const matchesFloor = selectedFloor === 'all' || resident.floor.toString() === selectedFloor;
    const matchesStatus = selectedStatus === 'all' || resident.status.toLowerCase() === selectedStatus.toLowerCase();
    
    return matchesSearch && matchesBuilding && matchesFloor && matchesStatus;
  });

  const getDisplayName = (resident: Resident) => {
    return resident.status === 'Tenant' && resident.tenantName ? resident.tenantName : resident.ownerName;
  };

  const totalResidents = residents.length;
  const totalFamilies = residents.length;
  const totalOccupancy = residents.reduce((sum, r) => sum + r.familySize, 0);
  const avgFamilySize = Math.round(totalOccupancy / totalFamilies * 10) / 10;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-100 rounded-xl">
              <Users className="h-8 w-8 text-orange-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Resident Directory</h1>
              <p className="text-gray-600">Complete directory of all society residents and their contact information</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-orange-300">
              <Download className="h-4 w-4 mr-2" />
              Export Directory
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Families</CardTitle>
              <Home className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{totalFamilies}</div>
              <p className="text-xs text-muted-foreground">Active households</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-amber-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Residents</CardTitle>
              <Users className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">{totalOccupancy}</div>
              <p className="text-xs text-muted-foreground">Individual members</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Family Size</CardTitle>
              <UserCheck className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{avgFamilySize}</div>
              <p className="text-xs text-muted-foreground">Members per family</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-orange-400">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
              <Building className="h-4 w-4 text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-400">100%</div>
              <p className="text-xs text-muted-foreground">Flats occupied</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5 text-orange-600" />
                Building Distribution
              </CardTitle>
              <CardDescription>Residents per building tower</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={buildingData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="building" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="families" fill="#F97316" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-orange-600" />
                Ownership Status
              </CardTitle>
              <CardDescription>Owner vs Tenant distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-5 w-5 text-orange-600" />
                Floor Occupancy
              </CardTitle>
              <CardDescription>Number of families per floor</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {floorData.map((floor, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-sm">{floor.floor}</span>
                      <span className="text-orange-600 font-medium">{floor.count} families</span>
                    </div>
                    <div className="w-full bg-orange-100 rounded-full h-2">
                      <div 
                        className="bg-orange-500 h-2 rounded-full"
                        style={{ width: `${floor.count > 0 ? (floor.count / 5) * 100 : 0}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 flex items-center gap-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, flat number, phone, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1"
                />
              </div>
              <div className="flex gap-2">
                <Select value={selectedBuilding} onValueChange={setSelectedBuilding}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Building" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Buildings</SelectItem>
                    <SelectItem value="Tower A">Tower A</SelectItem>
                    <SelectItem value="Tower B">Tower B</SelectItem>
                    <SelectItem value="Tower C">Tower C</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedFloor} onValueChange={setSelectedFloor}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Floor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Floors</SelectItem>
                    <SelectItem value="1">Floor 1</SelectItem>
                    <SelectItem value="2">Floor 2</SelectItem>
                    <SelectItem value="3">Floor 3</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="owner">Owners</SelectItem>
                    <SelectItem value="tenant">Tenants</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Residents Display */}
        <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as 'list' | 'cards')}>
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="cards">Card View</TabsTrigger>
              <TabsTrigger value="list">List View</TabsTrigger>
            </TabsList>
            <p className="text-sm text-muted-foreground">
              Showing {filteredResidents.length} of {totalResidents} residents
            </p>
          </div>

          <TabsContent value="cards" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResidents.map((resident) => (
                <Card key={resident.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-orange-100 text-orange-600">
                            {getDisplayName(resident).split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{getDisplayName(resident)}</CardTitle>
                          <p className="text-sm text-muted-foreground">{resident.flatNumber}</p>
                        </div>
                      </div>
                      <Badge className={`${resident.status === 'Owner' ? 'bg-orange-500' : 'bg-amber-500'} text-white`}>
                        {resident.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Building:</span>
                        <p className="font-medium">{resident.building}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Floor:</span>
                        <p className="font-medium">Floor {resident.floor}</p>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-orange-500" />
                        <span>{resident.phoneNumber}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-orange-500" />
                        <span className="truncate">{resident.email}</span>
                      </div>
                      {resident.occupation && (
                        <div className="flex items-center gap-2 text-sm">
                          <Briefcase className="h-4 w-4 text-orange-500" />
                          <span>{resident.occupation}</span>
                        </div>
                      )}
                    </div>
                    
                    <Separator />
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-orange-500" />
                        <span>{resident.familySize} members</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Baby className="h-4 w-4 text-orange-500" />
                        <span>{resident.children} children</span>
                      </div>
                    </div>
                    
                    {resident.parkingSlot && (
                      <div className="text-sm">
                        <span className="text-muted-foreground">Parking:</span>
                        <span className="ml-1 font-medium">{resident.parkingSlot}</span>
                      </div>
                    )}
                    
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Phone className="h-4 w-4 mr-1" />
                        Call
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Mail className="h-4 w-4 mr-1" />
                        Email
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="list">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Resident</TableHead>
                      <TableHead>Flat Details</TableHead>
                      <TableHead>Contact Info</TableHead>
                      <TableHead>Family</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredResidents.map((resident) => (
                      <TableRow key={resident.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback className="bg-orange-100 text-orange-600">
                                {getDisplayName(resident).split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{getDisplayName(resident)}</div>
                              {resident.occupation && (
                                <div className="text-sm text-muted-foreground">{resident.occupation}</div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{resident.flatNumber}</div>
                            <div className="text-sm text-muted-foreground">
                              {resident.building}, Floor {resident.floor}
                            </div>
                            {resident.parkingSlot && (
                              <div className="text-sm text-muted-foreground">
                                Parking: {resident.parkingSlot}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">{resident.phoneNumber}</div>
                            <div className="text-sm text-muted-foreground">{resident.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">{resident.familySize} members</div>
                            <div className="text-sm text-muted-foreground">
                              {resident.adults} adults, {resident.children} children
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={`${resident.status === 'Owner' ? 'bg-orange-500' : 'bg-amber-500'} text-white`}>
                            {resident.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                              <Phone className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Mail className="h-4 w-4" />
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
      </div>
    </div>
  );
}