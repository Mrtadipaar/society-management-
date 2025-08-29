import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Wrench, IndianRupee, TrendingUp, Users, Send, Download, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function MaintenanceManagement() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const maintenanceStats = [
    {
      title: 'Total Collected',
      value: '₹8,45,000',
      icon: IndianRupee,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Pending Dues',
      value: '₹1,15,000',
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Paid Users',
      value: '225/248',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Unpaid Users',
      value: '23/248',
      icon: Users,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const mockMaintenanceData = [
    { id: 1, flatNo: 'A-101', ownerName: 'Rajesh Kumar', amountDue: 5000, amountPaid: 5000, paymentDate: '2025-08-01', status: 'Paid' },
    { id: 2, flatNo: 'A-102', ownerName: 'Priya Sharma', amountDue: 5000, amountPaid: 0, paymentDate: '-', status: 'Unpaid' },
    { id: 3, flatNo: 'B-201', ownerName: 'Sunil Gupta', amountDue: 7500, amountPaid: 7500, paymentDate: '2025-08-03', status: 'Paid' },
    { id: 4, flatNo: 'B-202', ownerName: 'Meera Jain', amountDue: 5000, amountPaid: 2500, paymentDate: '2025-08-05', status: 'Partial' },
    { id: 5, flatNo: 'C-301', ownerName: 'Vikram Singh', amountDue: 6000, amountPaid: 0, paymentDate: '-', status: 'Unpaid' },
    { id: 6, flatNo: 'C-302', ownerName: 'Anita Verma', amountDue: 5000, amountPaid: 5000, paymentDate: '2025-08-02', status: 'Paid' }
  ];

  const chartData = [
    { month: 'Jan', collected: 820000, target: 900000 },
    { month: 'Feb', collected: 890000, target: 900000 },
    { month: 'Mar', collected: 750000, target: 900000 },
    { month: 'Apr', collected: 920000, target: 900000 },
    { month: 'May', collected: 880000, target: 900000 },
    { month: 'Jun', collected: 960000, target: 900000 },
    { month: 'Jul', collected: 845000, target: 900000 }
  ];

  const filteredData = mockMaintenanceData.filter(item => {
    const matchesSearch = item.flatNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.ownerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || item.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <Badge className="bg-green-100 text-green-800">Paid</Badge>;
      case 'Unpaid':
        return <Badge variant="destructive">Unpaid</Badge>;
      case 'Partial':
        return <Badge className="bg-orange-100 text-orange-800">Partial</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Wrench className="h-6 w-6" />
            Maintenance Management
          </h1>
          <p className="text-muted-foreground">Track maintenance payments and dues</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {maintenanceStats.map((stat, index) => {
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

      {/* Monthly Collection Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Collection Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value: number) => [`₹${value.toLocaleString()}`, '']} />
              <Bar dataKey="collected" fill="#3b82f6" name="Collected" />
              <Bar dataKey="target" fill="#e5e7eb" name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 flex items-center gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by flat number or owner name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="unpaid">Unpaid</SelectItem>
                <SelectItem value="partial">Partial</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Send className="h-4 w-4" />
              Send Reminder
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Maintenance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Maintenance Details ({filteredData.length} entries)</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Flat No.</TableHead>
                <TableHead>Owner Name</TableHead>
                <TableHead>Amount Due</TableHead>
                <TableHead>Amount Paid</TableHead>
                <TableHead>Payment Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.flatNo}</TableCell>
                  <TableCell>{item.ownerName}</TableCell>
                  <TableCell>₹{item.amountDue.toLocaleString()}</TableCell>
                  <TableCell>₹{item.amountPaid.toLocaleString()}</TableCell>
                  <TableCell>{item.paymentDate}</TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                      {item.status !== 'Paid' && (
                        <Button variant="ghost" size="sm" className="text-orange-600">
                          Remind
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
    </div>
  );
}