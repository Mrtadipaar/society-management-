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
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { 
  AlertTriangle, Siren, Phone, Users, MapPin, Clock, 
  Plus, Eye, Edit, Search, Shield, Activity, Zap,
  Building, Car, Truck, Ambulance, Flame, Droplets,
  Wind, Wifi, WifiOff, Battery, BatteryLow, Radio,
  Megaphone, Bell, MessageSquare, CheckCircle, XCircle,
  Timer, Calendar, User, Settings, Download, FileText,
  Navigation, Target, Route, Gauge, Home, RefreshCw
} from 'lucide-react';

interface EmergencyIncident {
  id: string;
  type: 'Fire' | 'Medical' | 'Security' | 'Natural Disaster' | 'Gas Leak' | 'Power Outage' | 'Elevator' | 'Flood';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Active' | 'Responding' | 'Contained' | 'Resolved';
  location: string;
  reportedBy: string;
  reportedAt: string;
  description: string;
  responseTeam?: string[];
  estimatedResolution?: string;
  affectedResidents?: number;
}

interface EmergencyContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  department: 'Fire' | 'Medical' | 'Police' | 'Utilities' | 'Management' | 'Maintenance';
  availability: 'Available' | 'Busy' | 'Off Duty';
  responseTime: string;
}

interface EmergencyEquipment {
  id: string;
  name: string;
  type: 'Fire Extinguisher' | 'First Aid Kit' | 'AED' | 'Emergency Light' | 'Smoke Detector' | 'Fire Alarm' | 'Sprinkler';
  location: string;
  status: 'Operational' | 'Needs Maintenance' | 'Out of Order' | 'Expired';
  lastChecked: string;
  expiryDate?: string;
  batteryLevel?: number;
}

interface EvacuationZone {
  id: string;
  name: string;
  capacity: number;
  currentOccupancy: number;
  status: 'Clear' | 'Evacuating' | 'Full' | 'Unsafe';
  assemblyPoint: string;
  estimatedTime: string;
}

export function EmergencyManagement() {
  const [selectedIncident, setSelectedIncident] = useState<EmergencyIncident | null>(null);
  const [isIncidentDetailOpen, setIsIncidentDetailOpen] = useState(false);
  const [isNewIncidentOpen, setIsNewIncidentOpen] = useState(false);
  const [emergencyStatus, setEmergencyStatus] = useState<'Normal' | 'Alert' | 'Emergency' | 'Critical'>('Normal');

  // Mock data
  const emergencyStats = {
    activeIncidents: 2,
    responseTeamsAvailable: 8,
    totalEquipment: 156,
    equipmentOperational: 142,
    lastDrillDate: '2024-11-15',
    avgResponseTime: '4.2 minutes'
  };

  const mockIncidents: EmergencyIncident[] = [
    {
      id: '1',
      type: 'Fire',
      severity: 'High',
      status: 'Responding',
      location: 'Tower A - 15th Floor',
      reportedBy: 'Resident - A-1502',
      reportedAt: '2024-12-15 14:30:00',
      description: 'Smoke detected in electrical panel room. Fire alarm activated.',
      responseTeam: ['Fire Team Alpha', 'Maintenance Team'],
      estimatedResolution: '2024-12-15 16:00:00',
      affectedResidents: 25
    },
    {
      id: '2',
      type: 'Medical',
      severity: 'Critical',
      status: 'Active',
      location: 'Community Hall',
      reportedBy: 'Security Guard',
      reportedAt: '2024-12-15 15:15:00',
      description: 'Elderly resident collapsed during community event. Ambulance requested.',
      responseTeam: ['Medical Response Team'],
      affectedResidents: 1
    },
    {
      id: '3',
      type: 'Power Outage',
      severity: 'Medium',
      status: 'Contained',
      location: 'Tower B - All Floors',
      reportedBy: 'System Alert',
      reportedAt: '2024-12-15 12:00:00',
      description: 'Main power supply disruption affecting entire tower. Backup generator activated.',
      responseTeam: ['Electrical Team', 'Maintenance'],
      estimatedResolution: '2024-12-15 18:00:00',
      affectedResidents: 120
    }
  ];

  const mockContacts: EmergencyContact[] = [
    {
      id: '1',
      name: 'Fire Station - Central',
      role: 'Fire Chief',
      phone: '101',
      email: 'central.fire@emergency.gov',
      department: 'Fire',
      availability: 'Available',
      responseTime: '5-8 mins'
    },
    {
      id: '2',
      name: 'Apollo Hospital',
      role: 'Emergency Department',
      phone: '108',
      email: 'emergency@apollo.com',
      department: 'Medical',
      availability: 'Available',
      responseTime: '8-12 mins'
    },
    {
      id: '3',
      name: 'Police Station - Sector 5',
      role: 'Station Officer',
      phone: '100',
      email: 'sector5@police.gov',
      department: 'Police',
      availability: 'Available',
      responseTime: '6-10 mins'
    },
    {
      id: '4',
      name: 'John Smith',
      role: 'Society Manager',
      phone: '+91 9876543210',
      email: 'manager@society.com',
      department: 'Management',
      availability: 'Available',
      responseTime: '2-5 mins'
    }
  ];

  const mockEquipment: EmergencyEquipment[] = [
    {
      id: '1',
      name: 'Fire Extinguisher - FE001',
      type: 'Fire Extinguisher',
      location: 'Tower A - Ground Floor Lobby',
      status: 'Operational',
      lastChecked: '2024-12-01',
      expiryDate: '2025-06-15'
    },
    {
      id: '2',
      name: 'AED Unit - Medical Room',
      type: 'AED',
      location: 'Medical Room - Ground Floor',
      status: 'Operational',
      lastChecked: '2024-12-10',
      batteryLevel: 85
    },
    {
      id: '3',
      name: 'Smoke Detector - SD-A-15-01',
      type: 'Smoke Detector',
      location: 'Tower A - 15th Floor Corridor',
      status: 'Needs Maintenance',
      lastChecked: '2024-11-20',
      batteryLevel: 15
    }
  ];

  const mockEvacuationZones: EvacuationZone[] = [
    {
      id: '1',
      name: 'Assembly Point A',
      capacity: 200,
      currentOccupancy: 0,
      status: 'Clear',
      assemblyPoint: 'Main Garden Area',
      estimatedTime: '5-8 minutes'
    },
    {
      id: '2',
      name: 'Assembly Point B',
      capacity: 150,
      currentOccupancy: 25,
      status: 'Evacuating',
      assemblyPoint: 'Parking Area - Section A',
      estimatedTime: '6-10 minutes'
    }
  ];

  const getIncidentTypeIcon = (type: string) => {
    switch (type) {
      case 'Fire': return <Flame className="h-5 w-5 text-red-600" />;
      case 'Medical': return <Ambulance className="h-5 w-5 text-blue-600" />;
      case 'Security': return <Shield className="h-5 w-5 text-orange-600" />;
      case 'Gas Leak': return <Wind className="h-5 w-5 text-purple-600" />;
      case 'Power Outage': return <Zap className="h-5 w-5 text-yellow-600" />;
      case 'Flood': return <Droplets className="h-5 w-5 text-blue-500" />;
      default: return <AlertTriangle className="h-5 w-5 text-gray-600" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-600 text-white animate-pulse';
      case 'High': return 'bg-red-500 text-white';
      case 'Medium': return 'bg-orange-500 text-white';
      case 'Low': return 'bg-yellow-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-red-100 text-red-800 border-red-200';
      case 'Responding': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Contained': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Resolved': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getEquipmentStatusColor = (status: string) => {
    switch (status) {
      case 'Operational': return 'text-green-600';
      case 'Needs Maintenance': return 'text-orange-600';
      case 'Out of Order': return 'text-red-600';
      case 'Expired': return 'text-red-500';
      default: return 'text-gray-600';
    }
  };

  const handleViewIncident = (incident: EmergencyIncident) => {
    setSelectedIncident(incident);
    setIsIncidentDetailOpen(true);
  };

  const getEmergencyStatusColor = () => {
    switch (emergencyStatus) {
      case 'Critical': return 'bg-red-600 text-white';
      case 'Emergency': return 'bg-red-500 text-white';
      case 'Alert': return 'bg-orange-500 text-white';
      case 'Normal': return 'bg-green-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  return (
    <div className="space-y-6 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 min-h-full p-6 -m-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold flex items-center gap-3 text-red-900">
            <div className="p-2 bg-red-600 rounded-lg">
              <Siren className="h-8 w-8 text-white" />
            </div>
            Emergency Command Center
          </h1>
          <p className="text-red-700 mt-1">Crisis management and emergency response coordination</p>
        </div>
        <div className="flex gap-3 items-center">
          <Badge className={`${getEmergencyStatusColor()} px-4 py-2 text-sm`}>
            <Activity className="h-4 w-4 mr-2" />
            Status: {emergencyStatus}
          </Badge>
          <Button variant="outline" size="sm" className="bg-white/70 border-red-300 text-red-800 hover:bg-red-100">
            <Download className="h-4 w-4 mr-2" />
            Export Logs
          </Button>
          <Dialog open={isNewIncidentOpen} onOpenChange={setIsNewIncidentOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white shadow-md">
                <Plus className="h-4 w-4 mr-2" />
                Report Emergency
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] bg-gradient-to-b from-red-50 to-orange-50">
              <DialogHeader>
                <DialogTitle className="text-red-900">Report Emergency Incident</DialogTitle>
                <DialogDescription className="text-red-700">
                  Report a new emergency incident for immediate response.
                </DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="incidentType">Emergency Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fire">Fire Emergency</SelectItem>
                        <SelectItem value="medical">Medical Emergency</SelectItem>
                        <SelectItem value="security">Security Incident</SelectItem>
                        <SelectItem value="gas">Gas Leak</SelectItem>
                        <SelectItem value="power">Power Outage</SelectItem>
                        <SelectItem value="flood">Flood/Water Emergency</SelectItem>
                        <SelectItem value="elevator">Elevator Emergency</SelectItem>
                        <SelectItem value="disaster">Natural Disaster</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="severity">Severity Level</Label>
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
                  <Input id="location" placeholder="e.g., Tower A - 15th Floor" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe the emergency situation..." rows={4} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="affectedCount">Affected Residents (if known)</Label>
                  <Input id="affectedCount" type="number" placeholder="Number of affected residents" />
                </div>
                <Alert className="border-red-200 bg-red-50">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <AlertTitle className="text-red-800">Emergency Protocol</AlertTitle>
                  <AlertDescription className="text-red-700">
                    This will immediately alert all emergency response teams and relevant authorities.
                  </AlertDescription>
                </Alert>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsNewIncidentOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-red-600 hover:bg-red-700">
                    <Siren className="h-4 w-4 mr-2" />
                    Report Emergency
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Emergency Alert Banner */}
      {emergencyStats.activeIncidents > 0 && (
        <Alert className="border-red-500 bg-red-100 animate-pulse">
          <Siren className="h-5 w-5 text-red-600" />
          <AlertTitle className="text-red-800">Active Emergency Situations</AlertTitle>
          <AlertDescription className="text-red-700">
            {emergencyStats.activeIncidents} emergency incident(s) currently active. Emergency response teams have been deployed.
            <Button className="ml-4 bg-red-600 hover:bg-red-700 text-white" size="sm">
              View Active Incidents
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Emergency Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card className="bg-white/80 backdrop-blur-sm border-red-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-700">Active Incidents</p>
                <p className="text-2xl font-bold text-red-900">{emergencyStats.activeIncidents}</p>
                {emergencyStats.activeIncidents > 0 && (
                  <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse mt-2"></div>
                )}
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-green-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700">Response Teams</p>
                <p className="text-2xl font-bold text-green-900">{emergencyStats.responseTeamsAvailable}</p>
                <p className="text-xs text-green-600">Available</p>
              </div>
              <Users className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-blue-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-700">Equipment Status</p>
                <p className="text-2xl font-bold text-blue-900">{emergencyStats.equipmentOperational}/{emergencyStats.totalEquipment}</p>
                <Progress value={(emergencyStats.equipmentOperational / emergencyStats.totalEquipment) * 100} className="mt-2 h-1" />
              </div>
              <Settings className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-purple-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-700">Avg Response</p>
                <p className="text-2xl font-bold text-purple-900">{emergencyStats.avgResponseTime}</p>
              </div>
              <Timer className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-orange-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700">Last Drill</p>
                <p className="text-lg font-bold text-orange-900">{new Date(emergencyStats.lastDrillDate).toLocaleDateString()}</p>
              </div>
              <Calendar className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-gray-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-700">System Status</p>
                <p className="font-bold text-green-900">All Systems</p>
                <p className="text-sm text-green-600">Operational</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="incidents" className="space-y-6">
        <TabsList className="bg-white/80 backdrop-blur-sm border border-red-200">
          <TabsTrigger value="incidents" className="data-[state=active]:bg-red-200 data-[state=active]:text-red-900">Active Incidents</TabsTrigger>
          <TabsTrigger value="contacts" className="data-[state=active]:bg-red-200 data-[state=active]:text-red-900">Emergency Contacts</TabsTrigger>
          <TabsTrigger value="equipment" className="data-[state=active]:bg-red-200 data-[state=active]:text-red-900">Equipment Status</TabsTrigger>
          <TabsTrigger value="evacuation" className="data-[state=active]:bg-red-200 data-[state=active]:text-red-900">Evacuation</TabsTrigger>
          <TabsTrigger value="protocols" className="data-[state=active]:bg-red-200 data-[state=active]:text-red-900">Protocols</TabsTrigger>
        </TabsList>

        <TabsContent value="incidents" className="space-y-6">
          <Card className="bg-white/90 backdrop-blur-sm border-red-200">
            <CardHeader className="bg-gradient-to-r from-red-100 to-orange-100 border-b border-red-200">
              <CardTitle className="flex items-center gap-2 text-red-900">
                <Siren className="h-5 w-5" />
                Emergency Incidents
              </CardTitle>
              <CardDescription className="text-red-700">Real-time emergency incident tracking and response</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-red-50">
                    <TableHead className="text-red-900">Type</TableHead>
                    <TableHead className="text-red-900">Severity</TableHead>
                    <TableHead className="text-red-900">Location</TableHead>
                    <TableHead className="text-red-900">Status</TableHead>
                    <TableHead className="text-red-900">Reported</TableHead>
                    <TableHead className="text-red-900">Response Team</TableHead>
                    <TableHead className="text-red-900">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockIncidents.map((incident) => (
                    <TableRow key={incident.id} className="hover:bg-red-50/50">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getIncidentTypeIcon(incident.type)}
                          <span className="font-medium text-red-900">{incident.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(incident.severity)}>
                          {incident.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-red-600" />
                          <span className="text-red-800">{incident.location}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(incident.status)}>
                          {incident.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-red-800">
                        <div>
                          <p className="text-sm">{new Date(incident.reportedAt).toLocaleString()}</p>
                          <p className="text-xs text-red-600">{incident.reportedBy}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-red-800">
                        {incident.responseTeam?.map((team, index) => (
                          <Badge key={index} variant="outline" className="mr-1 mb-1 border-red-300 text-red-700">
                            {team}
                          </Badge>
                        ))}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" onClick={() => handleViewIncident(incident)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600">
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

        <TabsContent value="contacts" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockContacts.map((contact) => (
              <Card key={contact.id} className="bg-white/90 backdrop-blur-sm border-red-200">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        contact.department === 'Fire' ? 'bg-red-100' :
                        contact.department === 'Medical' ? 'bg-blue-100' :
                        contact.department === 'Police' ? 'bg-purple-100' :
                        'bg-gray-100'
                      }`}>
                        {contact.department === 'Fire' && <Flame className="h-5 w-5 text-red-600" />}
                        {contact.department === 'Medical' && <Ambulance className="h-5 w-5 text-blue-600" />}
                        {contact.department === 'Police' && <Shield className="h-5 w-5 text-purple-600" />}
                        {contact.department === 'Management' && <User className="h-5 w-5 text-gray-600" />}
                        {contact.department === 'Utilities' && <Zap className="h-5 w-5 text-yellow-600" />}
                        {contact.department === 'Maintenance' && <Settings className="h-5 w-5 text-green-600" />}
                      </div>
                      <div>
                        <h3 className="font-semibold text-red-900">{contact.name}</h3>
                        <p className="text-sm text-red-700">{contact.role}</p>
                      </div>
                    </div>
                    <Badge className={
                      contact.availability === 'Available' ? 'bg-green-100 text-green-800' :
                      contact.availability === 'Busy' ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-100 text-gray-800'
                    }>
                      {contact.availability}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-red-600" />
                      <span className="text-red-800">{contact.phone}</span>
                      <Button size="sm" className="ml-auto bg-red-600 hover:bg-red-700 text-white">
                        Call Now
                      </Button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-red-700">Response Time:</span>
                      <span className="text-red-800 font-medium">{contact.responseTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="equipment" className="space-y-6">
          <Card className="bg-white/90 backdrop-blur-sm border-red-200">
            <CardHeader>
              <CardTitle className="text-red-900">Emergency Equipment Status</CardTitle>
              <CardDescription className="text-red-700">Monitor and maintain emergency equipment readiness</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-red-50">
                    <TableHead className="text-red-900">Equipment</TableHead>
                    <TableHead className="text-red-900">Type</TableHead>
                    <TableHead className="text-red-900">Location</TableHead>
                    <TableHead className="text-red-900">Status</TableHead>
                    <TableHead className="text-red-900">Last Checked</TableHead>
                    <TableHead className="text-red-900">Details</TableHead>
                    <TableHead className="text-red-900">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockEquipment.map((equipment) => (
                    <TableRow key={equipment.id} className="hover:bg-red-50/50">
                      <TableCell className="font-medium text-red-900">{equipment.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-red-300 text-red-700">
                          {equipment.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-red-600" />
                          <span className="text-red-800">{equipment.location}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className={`flex items-center gap-2 ${getEquipmentStatusColor(equipment.status)}`}>
                          {equipment.status === 'Operational' && <CheckCircle className="h-4 w-4" />}
                          {equipment.status === 'Needs Maintenance' && <AlertTriangle className="h-4 w-4" />}
                          {equipment.status === 'Out of Order' && <XCircle className="h-4 w-4" />}
                          <span>{equipment.status}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-red-800">{new Date(equipment.lastChecked).toLocaleDateString()}</TableCell>
                      <TableCell>
                        {equipment.batteryLevel && (
                          <div className="flex items-center gap-2">
                            <Battery className={`h-4 w-4 ${equipment.batteryLevel < 20 ? 'text-red-600' : 'text-green-600'}`} />
                            <span className="text-red-800">{equipment.batteryLevel}%</span>
                          </div>
                        )}
                        {equipment.expiryDate && (
                          <div className="text-sm text-red-700">
                            Expires: {new Date(equipment.expiryDate).toLocaleDateString()}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600">
                            <Settings className="h-4 w-4" />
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

        <TabsContent value="evacuation" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockEvacuationZones.map((zone) => (
              <Card key={zone.id} className={`bg-white/90 backdrop-blur-sm ${
                zone.status === 'Evacuating' ? 'border-orange-500 border-2' :
                zone.status === 'Full' ? 'border-red-500 border-2' :
                zone.status === 'Unsafe' ? 'border-red-600 border-2' :
                'border-green-200'
              }`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-red-900">{zone.name}</h3>
                      <p className="text-sm text-red-700">{zone.assemblyPoint}</p>
                    </div>
                    <Badge className={
                      zone.status === 'Clear' ? 'bg-green-100 text-green-800' :
                      zone.status === 'Evacuating' ? 'bg-orange-100 text-orange-800' :
                      zone.status === 'Full' ? 'bg-red-100 text-red-800' :
                      'bg-red-600 text-white'
                    }>
                      {zone.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-red-700">Occupancy</span>
                        <span className="text-red-800">{zone.currentOccupancy}/{zone.capacity}</span>
                      </div>
                      <Progress 
                        value={(zone.currentOccupancy / zone.capacity) * 100} 
                        className="h-2" 
                      />
                    </div>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-red-700">Estimated Time:</span>
                      <span className="text-red-800 font-medium">{zone.estimatedTime}</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1 bg-red-600 hover:bg-red-700 text-white">
                        <Navigation className="h-4 w-4 mr-2" />
                        Navigate
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-300 text-red-800">
                        <Megaphone className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card className="bg-white/90 backdrop-blur-sm border-red-200">
            <CardHeader>
              <CardTitle className="text-red-900">Evacuation Control Panel</CardTitle>
              <CardDescription className="text-red-700">Emergency evacuation procedures and announcements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button className="h-20 bg-red-600 hover:bg-red-700 flex flex-col items-center gap-2">
                  <Megaphone className="h-6 w-6" />
                  <span className="text-sm">Evacuation Alert</span>
                </Button>
                <Button className="h-20 bg-orange-600 hover:bg-orange-700 flex flex-col items-center gap-2">
                  <Radio className="h-6 w-6" />
                  <span className="text-sm">All Clear</span>
                </Button>
                <Button className="h-20 bg-blue-600 hover:bg-blue-700 flex flex-col items-center gap-2">
                  <Route className="h-6 w-6" />
                  <span className="text-sm">Route Update</span>
                </Button>
                <Button className="h-20 bg-purple-600 hover:bg-purple-700 flex flex-col items-center gap-2">
                  <Bell className="h-6 w-6" />
                  <span className="text-sm">Test Alert</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="protocols" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { type: 'Fire', icon: Flame, color: 'red', steps: ['Activate alarm', 'Call fire department', 'Evacuate affected areas', 'Deploy fire suppression'] },
              { type: 'Medical', icon: Ambulance, color: 'blue', steps: ['Assess situation', 'Call emergency services', 'Provide first aid', 'Clear access routes'] },
              { type: 'Security', icon: Shield, color: 'purple', steps: ['Secure area', 'Contact authorities', 'Evacuate if necessary', 'Document incident'] },
              { type: 'Gas Leak', icon: Wind, color: 'yellow', steps: ['Evacuate area', 'Shut off gas supply', 'Ventilate area', 'Call gas company'] },
              { type: 'Power Outage', icon: Zap, color: 'orange', steps: ['Switch to backup power', 'Check critical systems', 'Notify residents', 'Contact utility company'] },
              { type: 'Flood', icon: Droplets, color: 'cyan', steps: ['Stop water source', 'Evacuate affected areas', 'Deploy pumps', 'Document damage'] }
            ].map((protocol) => (
              <Card key={protocol.type} className="bg-white/90 backdrop-blur-sm border-red-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-900">
                    <protocol.icon className={`h-5 w-5 text-${protocol.color}-600`} />
                    {protocol.type} Protocol
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {protocol.steps.map((step, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full bg-${protocol.color}-100 text-${protocol.color}-800 flex items-center justify-center text-sm font-medium`}>
                          {index + 1}
                        </div>
                        <span className="text-red-800">{step}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white" size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    View Full Protocol
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Incident Detail Dialog */}
      <Dialog open={isIncidentDetailOpen} onOpenChange={setIsIncidentDetailOpen}>
        <DialogContent className="sm:max-w-[700px] bg-gradient-to-b from-red-50 to-orange-50">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-900">
              <Siren className="h-5 w-5" />
              Emergency Incident Details
            </DialogTitle>
          </DialogHeader>
          {selectedIncident && (
            <ScrollArea className="max-h-[60vh]">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-red-700">Incident Type</Label>
                    <div className="flex items-center gap-2">
                      {getIncidentTypeIcon(selectedIncident.type)}
                      <span className="font-medium text-red-900">{selectedIncident.type}</span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm text-red-700">Severity</Label>
                    <Badge className={getSeverityColor(selectedIncident.severity)}>
                      {selectedIncident.severity}
                    </Badge>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm text-red-700">Location</Label>
                  <p className="font-medium text-red-900 flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {selectedIncident.location}
                  </p>
                </div>
                
                <div>
                  <Label className="text-sm text-red-700">Description</Label>
                  <p className="text-red-900 mt-1 p-3 bg-red-50 rounded border border-red-200">
                    {selectedIncident.description}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-red-700">Reported By</Label>
                    <p className="text-red-900">{selectedIncident.reportedBy}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-red-700">Reported At</Label>
                    <p className="text-red-900">{new Date(selectedIncident.reportedAt).toLocaleString()}</p>
                  </div>
                </div>
                
                {selectedIncident.responseTeam && (
                  <div>
                    <Label className="text-sm text-red-700">Response Teams</Label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedIncident.responseTeam.map((team, index) => (
                        <Badge key={index} variant="outline" className="border-red-300 text-red-700">
                          {team}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {selectedIncident.affectedResidents && (
                  <div>
                    <Label className="text-sm text-red-700">Affected Residents</Label>
                    <p className="text-red-900">{selectedIncident.affectedResidents} residents</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsIncidentDetailOpen(false)}>
              Close
            </Button>
            <Button className="bg-red-600 hover:bg-red-700">Update Status</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}