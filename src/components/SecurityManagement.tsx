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
import { Switch } from './ui/switch';
import { 
  Shield, Camera, AlertTriangle, UserCheck, Users, Clock, 
  Plus, Eye, Edit, CheckCircle, XCircle, Activity, 
  MapPin, Phone, Bell, Zap, Lock, Unlock, Radio,
  Monitor, Wifi, WifiOff, Battery, BatteryLow, Settings2
} from 'lucide-react';

interface SecurityIncident {
  id: string;
  type: 'Intrusion' | 'Vandalism' | 'Emergency' | 'Suspicious Activity' | 'Equipment Failure';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'Investigating' | 'Resolved' | 'Closed';
  location: string;
  description: string;
  reportedBy: string;
  assignedTo?: string;
  timestamp: string;
  resolvedAt?: string;
  evidence?: string[];
}

interface SecurityDevice {
  id: string;
  name: string;
  type: 'Camera' | 'Access Control' | 'Alarm' | 'Sensor' | 'Intercom';
  location: string;
  status: 'Online' | 'Offline' | 'Maintenance' | 'Error';
  batteryLevel?: number;
  lastPing: string;
  model: string;
  installDate: string;
}

interface VisitorEntry {
  id: string;
  visitorName: string;
  visitingFlat: string;
  purpose: string;
  entryTime: string;
  exitTime?: string;
  guardOnDuty: string;
  vehicleNumber?: string;
  contactNumber: string;
  status: 'Inside' | 'Exited' | 'Overstay';
}

interface SecurityShift {
  id: string;
  guardName: string;
  shift: 'Morning' | 'Evening' | 'Night';
  startTime: string;
  endTime: string;
  location: string;
  status: 'On Duty' | 'Off Duty' | 'Break' | 'Emergency';
  contactNumber: string;
}

export function SecurityManagement() {
  const [selectedIncident, setSelectedIncident] = useState<SecurityIncident | null>(null);
  const [isIncidentDetailOpen, setIsIncidentDetailOpen] = useState(false);
  const [isNewIncidentOpen, setIsNewIncidentOpen] = useState(false);

  // Mock data
  const securityStats = {
    totalIncidents: 23,
    openIncidents: 4,
    devicesOnline: 47,
    devicesOffline: 3,
    currentVisitors: 12,
    guardsOnDuty: 6
  };

  const mockIncidents: SecurityIncident[] = [
    {
      id: '1',
      type: 'Suspicious Activity',
      severity: 'High',
      status: 'Investigating',
      location: 'Main Gate',
      description: 'Unknown person loitering near the main entrance for extended period',
      reportedBy: 'Security Guard - Raj',
      assignedTo: 'Security Supervisor',
      timestamp: '2024-12-15 22:30:00',
      evidence: ['Camera-01-footage.mp4']
    },
    {
      id: '2',
      type: 'Equipment Failure',
      severity: 'Medium',
      status: 'Open',
      location: 'Tower B - 5th Floor',
      description: 'CCTV Camera B-05 offline since 2 hours',
      reportedBy: 'System Alert',
      timestamp: '2024-12-15 20:15:00'
    },
    {
      id: '3',
      type: 'Emergency',
      severity: 'Critical',
      status: 'Resolved',
      location: 'Parking Area',
      description: 'Medical emergency - resident collapsed in parking area',
      reportedBy: 'Security Guard - Kumar',
      assignedTo: 'Emergency Response Team',
      timestamp: '2024-12-14 18:45:00',
      resolvedAt: '2024-12-14 19:15:00'
    }
  ];

  const mockDevices: SecurityDevice[] = [
    {
      id: '1',
      name: 'Main Gate Camera',
      type: 'Camera',
      location: 'Main Entrance',
      status: 'Online',
      lastPing: '2024-12-15 23:45:00',
      model: 'SecureCam Pro 4K',
      installDate: '2024-01-15'
    },
    {
      id: '2',
      name: 'Tower B Access Control',
      type: 'Access Control',
      location: 'Tower B Lobby',
      status: 'Online',
      lastPing: '2024-12-15 23:44:00',
      model: 'SmartLock Elite',
      installDate: '2024-03-10'
    },
    {
      id: '3',
      name: 'Parking Camera B-05',
      type: 'Camera',
      location: 'Parking Level B',
      status: 'Offline',
      lastPing: '2024-12-15 20:15:00',
      model: 'SecureCam Standard',
      installDate: '2024-02-20'
    },
    {
      id: '4',
      name: 'Emergency Alarm - Block C',
      type: 'Alarm',
      location: 'Block C Corridor',
      status: 'Online',
      batteryLevel: 85,
      lastPing: '2024-12-15 23:43:00',
      model: 'AlertMax 3.0',
      installDate: '2024-01-30'
    }
  ];

  const mockVisitors: VisitorEntry[] = [
    {
      id: '1',
      visitorName: 'Amit Sharma',
      visitingFlat: 'A-101',
      purpose: 'Personal Visit',
      entryTime: '2024-12-15 19:30:00',
      guardOnDuty: 'Raj Kumar',
      contactNumber: '+91 9876543210',
      status: 'Inside'
    },
    {
      id: '2',
      visitorName: 'Delivery Executive',
      visitingFlat: 'B-205',
      purpose: 'Package Delivery',
      entryTime: '2024-12-15 20:15:00',
      exitTime: '2024-12-15 20:25:00',
      guardOnDuty: 'Raj Kumar',
      vehicleNumber: 'MH12AB1234',
      contactNumber: '+91 9876543211',
      status: 'Exited'
    }
  ];

  const mockShifts: SecurityShift[] = [
    {
      id: '1',
      guardName: 'Raj Kumar',
      shift: 'Night',
      startTime: '22:00',
      endTime: '06:00',
      location: 'Main Gate',
      status: 'On Duty',
      contactNumber: '+91 9876543220'
    },
    {
      id: '2',
      guardName: 'Suresh Singh',
      shift: 'Night',
      startTime: '22:00',
      endTime: '06:00',
      location: 'Patrol',
      status: 'On Duty',
      contactNumber: '+91 9876543221'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Online': case 'On Duty': case 'Inside': return 'text-green-600 bg-green-100';
      case 'Offline': case 'Off Duty': case 'Exited': return 'text-gray-600 bg-gray-100';
      case 'Error': case 'Emergency': case 'Critical': return 'text-red-600 bg-red-100';
      case 'Maintenance': case 'Break': case 'Overstay': return 'text-orange-600 bg-orange-100';
      default: return 'text-blue-600 bg-blue-100';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-600 text-white';
      case 'High': return 'bg-red-500 text-white';
      case 'Medium': return 'bg-orange-500 text-white';
      case 'Low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const handleViewIncident = (incident: SecurityIncident) => {
    setSelectedIncident(incident);
    setIsIncidentDetailOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            <Shield className="h-6 w-6" />
            Security Management
          </h1>
          <p className="text-muted-foreground">Monitor security systems and incident reports</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100">
            <Bell className="h-4 w-4 mr-2" />
            Alerts (3)
          </Button>
          <Dialog open={isNewIncidentOpen} onOpenChange={setIsNewIncidentOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-red-600 hover:bg-red-700">
                <Plus className="h-4 w-4 mr-2" />
                Report Incident
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Report Security Incident</DialogTitle>
                <DialogDescription>
                  Report a new security incident or emergency situation.
                </DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="incidentType">Incident Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="intrusion">Intrusion</SelectItem>
                        <SelectItem value="vandalism">Vandalism</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                        <SelectItem value="suspicious">Suspicious Activity</SelectItem>
                        <SelectItem value="equipment">Equipment Failure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="severity">Severity</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select severity" />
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
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="Enter location" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe the incident..." rows={4} />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsNewIncidentOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-red-600 hover:bg-red-700">Report Incident</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Real-time Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700">Systems Status</p>
                <p className="text-2xl font-bold text-green-800">All Good</p>
              </div>
              <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700">Devices Online</p>
                <p className="text-2xl font-bold text-blue-800">{securityStats.devicesOnline}/{securityStats.devicesOnline + securityStats.devicesOffline}</p>
              </div>
              <Monitor className="h-6 w-6 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700">Open Incidents</p>
                <p className="text-2xl font-bold text-orange-800">{securityStats.openIncidents}</p>
              </div>
              <AlertTriangle className="h-6 w-6 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700">Current Visitors</p>
                <p className="text-2xl font-bold text-purple-800">{securityStats.currentVisitors}</p>
              </div>
              <UserCheck className="h-6 w-6 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-indigo-700">Guards on Duty</p>
                <p className="text-2xl font-bold text-indigo-800">{securityStats.guardsOnDuty}</p>
              </div>
              <Users className="h-6 w-6 text-indigo-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-700">Last Update</p>
                <p className="font-semibold text-gray-800">23:45</p>
              </div>
              <Clock className="h-6 w-6 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="monitoring" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-gray-100">
          <TabsTrigger value="monitoring" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">Live Monitoring</TabsTrigger>
          <TabsTrigger value="incidents" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">Incidents</TabsTrigger>
          <TabsTrigger value="devices" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">Devices</TabsTrigger>
          <TabsTrigger value="visitors" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Visitors</TabsTrigger>
          <TabsTrigger value="personnel" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white">Personnel</TabsTrigger>
        </TabsList>

        <TabsContent value="monitoring" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Security Zones */}
            <Card className="lg:col-span-2 bg-slate-900 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <MapPin className="h-5 w-5" />
                  Security Zones
                </CardTitle>
                <CardDescription className="text-slate-300">Real-time zone monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { zone: 'Main Entrance', status: 'Secure', cameras: 3 },
                    { zone: 'Parking Area', status: 'Alert', cameras: 5 },
                    { zone: 'Tower A', status: 'Secure', cameras: 4 },
                    { zone: 'Tower B', status: 'Secure', cameras: 4 },
                    { zone: 'Common Areas', status: 'Secure', cameras: 6 },
                    { zone: 'Perimeter', status: 'Secure', cameras: 8 }
                  ].map((zone) => (
                    <div key={zone.zone} className="p-3 bg-slate-800 rounded-lg border border-slate-700">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-white">{zone.zone}</h4>
                        <div className={`h-2 w-2 rounded-full ${
                          zone.status === 'Secure' ? 'bg-green-500 animate-pulse' : 'bg-orange-500 animate-pulse'
                        }`}></div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <Camera className="h-3 w-3" />
                        <span>{zone.cameras} cameras</span>
                        <span className={`ml-auto px-2 py-1 rounded text-xs ${
                          zone.status === 'Secure' ? 'bg-green-600 text-white' : 'bg-orange-600 text-white'
                        }`}>
                          {zone.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Active Alerts */}
            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-800">
                  <Bell className="h-5 w-5" />
                  Active Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-red-100 rounded-lg border border-red-200">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium text-red-800">Camera Offline</p>
                        <p className="text-sm text-red-600">Parking Camera B-05</p>
                        <p className="text-xs text-red-500">2 hours ago</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-orange-100 rounded-lg border border-orange-200">
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 text-orange-600 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium text-orange-800">Visitor Overstay</p>
                        <p className="text-sm text-orange-600">John Doe - A-101</p>
                        <p className="text-xs text-orange-500">30 mins overdue</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-yellow-100 rounded-lg border border-yellow-200">
                    <div className="flex items-start gap-2">
                      <Battery className="h-4 w-4 text-yellow-600 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium text-yellow-800">Low Battery</p>
                        <p className="text-sm text-yellow-600">Alarm Block C - 15%</p>
                        <p className="text-xs text-yellow-500">1 hour ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Controls */}
          <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
            <CardHeader>
              <CardTitle className="text-white">Emergency Controls</CardTitle>
              <CardDescription className="text-gray-300">Quick access to emergency functions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button className="h-16 bg-red-600 hover:bg-red-700 flex flex-col items-center gap-1">
                  <AlertTriangle className="h-6 w-6" />
                  <span className="text-xs">Emergency Alert</span>
                </Button>
                <Button className="h-16 bg-orange-600 hover:bg-orange-700 flex flex-col items-center gap-1">
                  <Lock className="h-6 w-6" />
                  <span className="text-xs">Lockdown</span>
                </Button>
                <Button className="h-16 bg-blue-600 hover:bg-blue-700 flex flex-col items-center gap-1">
                  <Radio className="h-6 w-6" />
                  <span className="text-xs">All Guards</span>
                </Button>
                <Button className="h-16 bg-green-600 hover:bg-green-700 flex flex-col items-center gap-1">
                  <Phone className="h-6 w-6" />
                  <span className="text-xs">Emergency Services</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="incidents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Security Incidents
              </CardTitle>
              <CardDescription>Track and manage security incidents</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Reported By</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockIncidents.map((incident) => (
                    <TableRow key={incident.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {incident.type === 'Emergency' && <AlertTriangle className="h-4 w-4 text-red-600" />}
                          {incident.type === 'Equipment Failure' && <Settings2 className="h-4 w-4 text-orange-600" />}
                          {incident.type === 'Suspicious Activity' && <Eye className="h-4 w-4 text-yellow-600" />}
                          <span className="font-medium">{incident.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(incident.severity)}>
                          {incident.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-gray-500" />
                          {incident.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(incident.status)}>
                          {incident.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{incident.reportedBy}</TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {new Date(incident.timestamp).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={() => handleViewIncident(incident)}>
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

        <TabsContent value="devices" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5 text-blue-600" />
                Security Devices
              </CardTitle>
              <CardDescription>Monitor and manage security equipment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {mockDevices.map((device) => (
                  <Card key={device.id} className={`border-l-4 ${
                    device.status === 'Online' ? 'border-l-green-500 bg-green-50' :
                    device.status === 'Offline' ? 'border-l-red-500 bg-red-50' :
                    'border-l-orange-500 bg-orange-50'
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {device.type === 'Camera' && <Camera className="h-4 w-4" />}
                          {device.type === 'Access Control' && <Lock className="h-4 w-4" />}
                          {device.type === 'Alarm' && <Bell className="h-4 w-4" />}
                          <h4 className="font-medium">{device.name}</h4>
                        </div>
                        <div className={`flex items-center gap-1 ${
                          device.status === 'Online' ? 'text-green-600' :
                          device.status === 'Offline' ? 'text-red-600' :
                          'text-orange-600'
                        }`}>
                          {device.status === 'Online' ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
                          <span className="text-xs font-medium">{device.status}</span>
                        </div>
                      </div>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span>{device.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>Last ping: {new Date(device.lastPing).toLocaleString()}</span>
                        </div>
                        {device.batteryLevel && (
                          <div className="flex items-center gap-1">
                            {device.batteryLevel > 20 ? 
                              <Battery className="h-3 w-3" /> : 
                              <BatteryLow className="h-3 w-3 text-orange-500" />
                            }
                            <span>Battery: {device.batteryLevel}%</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="visitors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-purple-600" />
                Visitor Management
              </CardTitle>
              <CardDescription>Track visitor entries and exits</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Visitor Name</TableHead>
                    <TableHead>Visiting Flat</TableHead>
                    <TableHead>Purpose</TableHead>
                    <TableHead>Entry Time</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Guard on Duty</TableHead>
                    <TableHead>Contact</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockVisitors.map((visitor) => (
                    <TableRow key={visitor.id}>
                      <TableCell className="font-medium">{visitor.visitorName}</TableCell>
                      <TableCell>{visitor.visitingFlat}</TableCell>
                      <TableCell>{visitor.purpose}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(visitor.entryTime).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(visitor.status)}>
                          <div className="flex items-center gap-1">
                            {visitor.status === 'Inside' && <Activity className="h-3 w-3" />}
                            {visitor.status === 'Exited' && <CheckCircle className="h-3 w-3" />}
                            {visitor.status === 'Overstay' && <Clock className="h-3 w-3" />}
                            {visitor.status}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>{visitor.guardOnDuty}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          <span className="text-sm">{visitor.contactNumber}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="personnel" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-indigo-600" />
                Security Personnel
              </CardTitle>
              <CardDescription>Manage security staff and shifts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockShifts.map((shift) => (
                  <Card key={shift.id} className={`${
                    shift.status === 'On Duty' ? 'bg-green-50 border-green-200' :
                    shift.status === 'Break' ? 'bg-orange-50 border-orange-200' :
                    'bg-gray-50 border-gray-200'
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{shift.guardName}</h4>
                        <Badge className={getStatusColor(shift.status)}>
                          {shift.status}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Shift:</span>
                          <span className="font-medium">{shift.shift}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Time:</span>
                          <span>{shift.startTime} - {shift.endTime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Location:</span>
                          <span>{shift.location}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Contact:</span>
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            <span className="text-xs">{shift.contactNumber}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Incident Detail Dialog */}
      <Dialog open={isIncidentDetailOpen} onOpenChange={setIsIncidentDetailOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Incident Details
            </DialogTitle>
          </DialogHeader>
          {selectedIncident && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Type</Label>
                  <p className="font-medium">{selectedIncident.type}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Severity</Label>
                  <Badge className={getSeverityColor(selectedIncident.severity)}>
                    {selectedIncident.severity}
                  </Badge>
                </div>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Location</Label>
                <p className="font-medium flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {selectedIncident.location}
                </p>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">Description</Label>
                <p className="mt-1">{selectedIncident.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Reported By</Label>
                  <p>{selectedIncident.reportedBy}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Time</Label>
                  <p>{new Date(selectedIncident.timestamp).toLocaleString()}</p>
                </div>
              </div>
              {selectedIncident.assignedTo && (
                <div>
                  <Label className="text-sm text-muted-foreground">Assigned To</Label>
                  <p>{selectedIncident.assignedTo}</p>
                </div>
              )}
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsIncidentDetailOpen(false)}>
                  Close
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">Update Status</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}