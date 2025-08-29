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
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { 
  Package, Plus, Search, Filter, Download, Eye, Edit, Trash2, 
  AlertTriangle, CheckCircle, Clock, MapPin, Calendar, IndianRupee,
  TrendingUp, TrendingDown, Archive, Settings, FileText, BarChart3
} from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  type: 'Asset' | 'Consumable' | 'Tool' | 'Equipment';
  quantity: number;
  minQuantity: number;
  unit: string;
  location: string;
  purchaseDate: string;
  purchasePrice: number;
  supplier: string;
  condition: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Out of Service';
  status: 'Available' | 'In Use' | 'Maintenance' | 'Reserved' | 'Disposed';
  assignedTo?: string;
  lastMaintenance?: string;
  nextMaintenance?: string;
  warranty?: string;
  serialNumber?: string;
  description: string;
}

interface MaintenanceRecord {
  id: string;
  itemId: string;
  itemName: string;
  type: 'Routine' | 'Repair' | 'Inspection' | 'Upgrade';
  description: string;
  cost: number;
  date: string;
  performedBy: string;
  nextDue?: string;
  status: 'Completed' | 'Pending' | 'Overdue';
}

export function InventoryManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Mock data
  const inventoryStats = {
    totalItems: 324,
    totalValue: 1250000,
    lowStock: 12,
    needMaintenance: 8,
    inUse: 156,
    available: 168
  };

  const categoryDistribution = [
    { category: 'Electronics', count: 78, value: 450000, color: '#0088FE' },
    { category: 'Furniture', count: 89, value: 320000, color: '#00C49F' },
    { category: 'Tools', count: 45, value: 125000, color: '#FFBB28' },
    { category: 'Security Equipment', count: 34, value: 280000, color: '#FF8042' },
    { category: 'Maintenance Supplies', count: 52, value: 45000, color: '#8884d8' },
    { category: 'Office Supplies', count: 26, value: 30000, color: '#82ca9d' }
  ];

  const monthlySpending = [
    { month: 'Jan', amount: 45000, items: 8 },
    { month: 'Feb', amount: 32000, items: 5 },
    { month: 'Mar', amount: 67000, items: 12 },
    { month: 'Apr', amount: 28000, items: 4 },
    { month: 'May', amount: 89000, items: 15 },
    { month: 'Jun', amount: 53000, items: 9 },
  ];

  const mockInventory: InventoryItem[] = [
    {
      id: '1',
      name: 'CCTV Camera - Dome Type',
      category: 'Security Equipment',
      type: 'Equipment',
      quantity: 12,
      minQuantity: 2,
      unit: 'pieces',
      location: 'Security Room',
      purchaseDate: '2024-01-15',
      purchasePrice: 8500,
      supplier: 'SecureTech Solutions',
      condition: 'Good',
      status: 'In Use',
      assignedTo: 'Security Team',
      lastMaintenance: '2024-10-15',
      nextMaintenance: '2025-01-15',
      warranty: '2026-01-15',
      serialNumber: 'CCT-2024-001-012',
      description: 'High-definition dome cameras for common area surveillance'
    },
    {
      id: '2',
      name: 'Generator - 50 KVA',
      category: 'Equipment',
      type: 'Asset',
      quantity: 2,
      minQuantity: 1,
      unit: 'pieces',
      location: 'Generator Room',
      purchaseDate: '2023-06-20',
      purchasePrice: 125000,
      supplier: 'PowerGen India',
      condition: 'Excellent',
      status: 'Available',
      lastMaintenance: '2024-11-01',
      nextMaintenance: '2025-02-01',
      warranty: '2025-06-20',
      serialNumber: 'GEN-50KVA-001',
      description: 'Backup power generator for emergency situations'
    },
    {
      id: '3',
      name: 'Cleaning Supplies - Detergent',
      category: 'Maintenance Supplies',
      type: 'Consumable',
      quantity: 5,
      minQuantity: 10,
      unit: 'boxes',
      location: 'Storage Room A',
      purchaseDate: '2024-11-01',
      purchasePrice: 2500,
      supplier: 'CleanMax Supplies',
      condition: 'Good',
      status: 'Available',
      description: 'Industrial grade cleaning detergent for common areas'
    },
    {
      id: '4',
      name: 'Conference Table - Executive',
      category: 'Furniture',
      type: 'Asset',
      quantity: 3,
      minQuantity: 1,
      unit: 'pieces',
      location: 'Community Hall',
      purchaseDate: '2023-03-10',
      purchasePrice: 45000,
      supplier: 'Office Furniture Pro',
      condition: 'Good',
      status: 'In Use',
      assignedTo: 'Community Hall',
      description: 'Large executive conference table for meetings'
    },
    {
      id: '5',
      name: 'Fire Extinguisher - ABC Type',
      category: 'Safety Equipment',
      type: 'Equipment',
      quantity: 8,
      minQuantity: 5,
      unit: 'pieces',
      location: 'Various Floors',
      purchaseDate: '2024-08-15',
      purchasePrice: 3200,
      supplier: 'Fire Safety Corp',
      condition: 'Excellent',
      status: 'In Use',
      lastMaintenance: '2024-08-15',
      nextMaintenance: '2025-08-15',
      warranty: '2027-08-15',
      serialNumber: 'FE-ABC-001-008',
      description: 'ABC type fire extinguishers for fire safety'
    },
    {
      id: '6',
      name: 'Elevator Maintenance Tools',
      category: 'Tools',
      type: 'Tool',
      quantity: 1,
      minQuantity: 1,
      unit: 'set',
      location: 'Maintenance Room',
      purchaseDate: '2023-12-05',
      purchasePrice: 18500,
      supplier: 'ElevatorTech Tools',
      condition: 'Good',
      status: 'Available',
      assignedTo: 'Maintenance Team',
      description: 'Specialized tools for elevator maintenance and repair'
    }
  ];

  const mockMaintenanceRecords: MaintenanceRecord[] = [
    {
      id: '1',
      itemId: '1',
      itemName: 'CCTV Camera - Dome Type',
      type: 'Routine',
      description: 'Quarterly camera cleaning and lens inspection',
      cost: 1200,
      date: '2024-10-15',
      performedBy: 'SecureTech Solutions',
      nextDue: '2025-01-15',
      status: 'Completed'
    },
    {
      id: '2',
      itemId: '2',
      itemName: 'Generator - 50 KVA',
      type: 'Routine',
      description: 'Monthly generator service and oil change',
      cost: 3500,
      date: '2024-11-01',
      performedBy: 'PowerGen Maintenance',
      nextDue: '2025-02-01',
      status: 'Completed'
    },
    {
      id: '3',
      itemId: '5',
      itemName: 'Fire Extinguisher - ABC Type',
      type: 'Inspection',
      description: 'Annual fire extinguisher inspection and refill',
      cost: 800,
      date: '2024-12-20',
      performedBy: 'Fire Safety Corp',
      nextDue: '2025-12-20',
      status: 'Pending'
    }
  ];

  const filteredInventory = mockInventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category.toLowerCase() === filterCategory.toLowerCase();
    const matchesType = filterType === 'all' || item.type.toLowerCase() === filterType.toLowerCase();
    const matchesStatus = filterStatus === 'all' || item.status.toLowerCase() === filterStatus.toLowerCase();
    
    return matchesSearch && matchesCategory && matchesType && matchesStatus;
  });

  const lowStockItems = mockInventory.filter(item => item.quantity <= item.minQuantity);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddItemOpen(false);
  };

  const handleViewItem = (item: InventoryItem) => {
    setSelectedItem(item);
    setIsDetailOpen(true);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Available':
        return <Badge className="bg-green-100 text-green-800">Available</Badge>;
      case 'In Use':
        return <Badge className="bg-blue-100 text-blue-800">In Use</Badge>;
      case 'Maintenance':
        return <Badge className="bg-orange-100 text-orange-800">Maintenance</Badge>;
      case 'Reserved':
        return <Badge className="bg-purple-100 text-purple-800">Reserved</Badge>;
      case 'Disposed':
        return <Badge variant="secondary">Disposed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getConditionBadge = (condition: string) => {
    switch (condition) {
      case 'Excellent':
        return <Badge className="bg-green-100 text-green-800">Excellent</Badge>;
      case 'Good':
        return <Badge className="bg-blue-100 text-blue-800">Good</Badge>;
      case 'Fair':
        return <Badge className="bg-yellow-100 text-yellow-800">Fair</Badge>;
      case 'Poor':
        return <Badge className="bg-orange-100 text-orange-800">Poor</Badge>;
      case 'Out of Service':
        return <Badge variant="destructive">Out of Service</Badge>;
      default:
        return <Badge variant="secondary">{condition}</Badge>;
    }
  };

  const getMaintenanceStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'Pending':
        return <Badge className="bg-orange-100 text-orange-800">Pending</Badge>;
      case 'Overdue':
        return <Badge variant="destructive">Overdue</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            <Package className="h-6 w-6" />
            Inventory Management
          </h1>
          <p className="text-muted-foreground">Track society assets and inventory items</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Dialog open={isAddItemOpen} onOpenChange={setIsAddItemOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Add New Inventory Item</DialogTitle>
                <DialogDescription>
                  Add a new item to the society inventory.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddItem} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Item Name</Label>
                    <Input id="name" placeholder="Enter item name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="electronics">Electronics</SelectItem>
                        <SelectItem value="furniture">Furniture</SelectItem>
                        <SelectItem value="tools">Tools</SelectItem>
                        <SelectItem value="security">Security Equipment</SelectItem>
                        <SelectItem value="maintenance">Maintenance Supplies</SelectItem>
                        <SelectItem value="safety">Safety Equipment</SelectItem>
                        <SelectItem value="office">Office Supplies</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asset">Asset</SelectItem>
                        <SelectItem value="consumable">Consumable</SelectItem>
                        <SelectItem value="tool">Tool</SelectItem>
                        <SelectItem value="equipment">Equipment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input id="quantity" type="number" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minQuantity">Min Quantity</Label>
                    <Input id="minQuantity" type="number" placeholder="0" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select unit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pieces">Pieces</SelectItem>
                        <SelectItem value="boxes">Boxes</SelectItem>
                        <SelectItem value="sets">Sets</SelectItem>
                        <SelectItem value="kg">Kilograms</SelectItem>
                        <SelectItem value="liters">Liters</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" placeholder="Storage location" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="purchasePrice">Purchase Price (₹)</Label>
                    <Input id="purchasePrice" type="number" placeholder="0.00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="supplier">Supplier</Label>
                    <Input id="supplier" placeholder="Supplier name" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="purchaseDate">Purchase Date</Label>
                    <Input id="purchaseDate" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="warranty">Warranty Until</Label>
                    <Input id="warranty" type="date" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Item description..." rows={3} />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsAddItemOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Add Item</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Items</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{inventoryStats.totalItems}</div>
                <p className="text-xs text-muted-foreground">Inventory items</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                <IndianRupee className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{(inventoryStats.totalValue / 100000).toFixed(1)}L</div>
                <p className="text-xs text-muted-foreground">Asset value</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
                <AlertTriangle className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{inventoryStats.lowStock}</div>
                <p className="text-xs text-muted-foreground">Need restock</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Maintenance Due</CardTitle>
                <Clock className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{inventoryStats.needMaintenance}</div>
                <p className="text-xs text-muted-foreground">Items overdue</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">In Use</CardTitle>
                <Settings className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{inventoryStats.inUse}</div>
                <p className="text-xs text-muted-foreground">Currently assigned</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Available</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{inventoryStats.available}</div>
                <p className="text-xs text-muted-foreground">Ready for use</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Inventory by Category</CardTitle>
                <CardDescription>Distribution of items by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({category, percent}) => `${category} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {categoryDistribution.map((entry, index) => (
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
                <CardTitle>Monthly Procurement</CardTitle>
                <CardDescription>Items purchased and spending trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlySpending}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [
                      name === 'amount' ? `₹${value.toLocaleString()}` : value,
                      name === 'amount' ? 'Amount' : 'Items'
                    ]} />
                    <Bar dataKey="amount" fill="#3b82f6" name="amount" />
                    <Bar dataKey="items" fill="#10b981" name="items" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Low Stock Alert */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                Low Stock Alerts
              </CardTitle>
              <CardDescription>Items that need restocking</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Current Stock</TableHead>
                    <TableHead>Min Required</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStockItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell className="text-orange-600">{item.quantity} {item.unit}</TableCell>
                      <TableCell>{item.minQuantity} {item.unit}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline">
                          Reorder
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search inventory..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="furniture">Furniture</SelectItem>
                    <SelectItem value="tools">Tools</SelectItem>
                    <SelectItem value="security equipment">Security Equipment</SelectItem>
                    <SelectItem value="maintenance supplies">Maintenance Supplies</SelectItem>
                    <SelectItem value="safety equipment">Safety Equipment</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="asset">Asset</SelectItem>
                    <SelectItem value="consumable">Consumable</SelectItem>
                    <SelectItem value="tool">Tool</SelectItem>
                    <SelectItem value="equipment">Equipment</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="in use">In Use</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="reserved">Reserved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Inventory Table */}
          <Card>
            <CardHeader>
              <CardTitle>Inventory Items ({filteredInventory.length})</CardTitle>
              <CardDescription>Complete list of society assets and supplies</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {item.quantity <= item.minQuantity && (
                            <AlertTriangle className="h-4 w-4 text-orange-600" />
                          )}
                          {item.quantity} {item.unit}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          {item.location}
                        </div>
                      </TableCell>
                      <TableCell>{getConditionBadge(item.condition)}</TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                      <TableCell>₹{item.purchasePrice.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" onClick={() => handleViewItem(item)}>
                            <Eye className="h-4 w-4" />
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

        <TabsContent value="maintenance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Maintenance Records</CardTitle>
              <CardDescription>Track maintenance activities and schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Performed By</TableHead>
                    <TableHead>Next Due</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockMaintenanceRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.itemName}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{record.type}</Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{record.description}</TableCell>
                      <TableCell>₹{record.cost.toLocaleString()}</TableCell>
                      <TableCell>{new Date(record.date).toLocaleDateString()}</TableCell>
                      <TableCell>{record.performedBy}</TableCell>
                      <TableCell>
                        {record.nextDue ? new Date(record.nextDue).toLocaleDateString() : '-'}
                      </TableCell>
                      <TableCell>{getMaintenanceStatusBadge(record.status)}</TableCell>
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
                <CardTitle>Asset Value by Category</CardTitle>
                <CardDescription>Total value of assets in each category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={categoryDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Value']} />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Procurement Trends</CardTitle>
                <CardDescription>Monthly spending on inventory</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlySpending}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Amount']} />
                    <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Inventory Summary</CardTitle>
                <CardDescription>Complete inventory report with values</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="current">Current Inventory</SelectItem>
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

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Maintenance Report</CardTitle>
                <CardDescription>Maintenance activities and schedules</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timeframe" />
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
                <CardTitle className="text-lg">Asset Depreciation</CardTitle>
                <CardDescription>Asset value depreciation analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="electronics">Electronics</SelectItem>
                      <SelectItem value="furniture">Furniture</SelectItem>
                      <SelectItem value="equipment">Equipment</SelectItem>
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
                <CardTitle className="text-lg">Purchase Analysis</CardTitle>
                <CardDescription>Procurement and spending analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Input type="date" placeholder="From date" />
                    <Input type="date" placeholder="To date" />
                  </div>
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
                <CardTitle className="text-lg">Low Stock Report</CardTitle>
                <CardDescription>Items requiring restocking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select urgency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Items</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="low">Low Stock</SelectItem>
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
                <CardTitle className="text-lg">Custom Report</CardTitle>
                <CardDescription>Create custom inventory reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Build Custom Report
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Configure filters and generate tailored reports
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Item Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              {selectedItem?.name}
            </DialogTitle>
            <DialogDescription>
              {selectedItem?.category} - {selectedItem?.type}
            </DialogDescription>
          </DialogHeader>
          {selectedItem && (
            <ScrollArea className="max-h-[60vh]">
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm text-muted-foreground">Status</Label>
                      <div className="mt-1">{getStatusBadge(selectedItem.status)}</div>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Condition</Label>
                      <div className="mt-1">{getConditionBadge(selectedItem.condition)}</div>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Quantity</Label>
                      <p className="mt-1">{selectedItem.quantity} {selectedItem.unit}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Location</Label>
                      <p className="mt-1 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {selectedItem.location}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm text-muted-foreground">Purchase Price</Label>
                      <p className="mt-1">₹{selectedItem.purchasePrice.toLocaleString()}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Purchase Date</Label>
                      <p className="mt-1">{new Date(selectedItem.purchaseDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Supplier</Label>
                      <p className="mt-1">{selectedItem.supplier}</p>
                    </div>
                    {selectedItem.serialNumber && (
                      <div>
                        <Label className="text-sm text-muted-foreground">Serial Number</Label>
                        <p className="mt-1 font-mono text-sm">{selectedItem.serialNumber}</p>
                      </div>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Description */}
                <div>
                  <Label className="text-sm text-muted-foreground">Description</Label>
                  <p className="mt-2 text-sm">{selectedItem.description}</p>
                </div>

                {/* Maintenance Info */}
                {(selectedItem.lastMaintenance || selectedItem.nextMaintenance) && (
                  <>
                    <Separator />
                    <div>
                      <Label className="text-sm text-muted-foreground">Maintenance Information</Label>
                      <div className="mt-2 space-y-2">
                        {selectedItem.lastMaintenance && (
                          <div className="flex justify-between">
                            <span className="text-sm">Last Maintenance:</span>
                            <span className="text-sm">{new Date(selectedItem.lastMaintenance).toLocaleDateString()}</span>
                          </div>
                        )}
                        {selectedItem.nextMaintenance && (
                          <div className="flex justify-between">
                            <span className="text-sm">Next Maintenance:</span>
                            <span className="text-sm">{new Date(selectedItem.nextMaintenance).toLocaleDateString()}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {/* Warranty Info */}
                {selectedItem.warranty && (
                  <>
                    <Separator />
                    <div>
                      <Label className="text-sm text-muted-foreground">Warranty</Label>
                      <p className="mt-2 text-sm">Valid until {new Date(selectedItem.warranty).toLocaleDateString()}</p>
                    </div>
                  </>
                )}
              </div>
            </ScrollArea>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
              Close
            </Button>
            <Button>Edit Item</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}