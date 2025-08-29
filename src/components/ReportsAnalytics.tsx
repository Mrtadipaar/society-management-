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
import { Checkbox } from './ui/checkbox';
import { Switch } from './ui/switch';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, ComposedChart
} from 'recharts';
import { 
  BarChart3, Download, FileText, Calendar, Clock, Users, IndianRupee,
  TrendingUp, TrendingDown, AlertCircle, CheckCircle, Settings, Filter,
  Eye, Mail, Printer, Share2, Plus, Search, Building2, Wrench, 
  MessageSquare, Package, CalendarDays, DollarSign, Activity
} from 'lucide-react';

interface ReportTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  lastGenerated?: string;
  frequency: 'One-time' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly';
  status: 'Active' | 'Inactive';
  recipients: string[];
}

interface CustomReport {
  id: string;
  name: string;
  modules: string[];
  dateRange: {
    from: string;
    to: string;
  };
  filters: Record<string, any>;
  charts: string[];
  tables: string[];
}

export function ReportsAnalytics() {
  const [selectedDateRange, setSelectedDateRange] = useState('last30days');
  const [isCustomReportOpen, setIsCustomReportOpen] = useState(false);
  const [selectedReports, setSelectedReports] = useState<string[]>([]);
  const [customReport, setCustomReport] = useState<CustomReport>({
    id: '',
    name: '',
    modules: [],
    dateRange: { from: '', to: '' },
    filters: {},
    charts: [],
    tables: []
  });

  // Mock data for analytics
  const overallKPIs = {
    totalResidents: 324,
    activeComplaints: 12,
    pendingMaintenance: 8,
    monthlyRevenue: 485000,
    occupancyRate: 94.5,
    satisfactionScore: 4.2
  };

  const monthlyTrends = [
    { month: 'Jan', revenue: 450000, expenses: 320000, complaints: 15, maintenance: 8, events: 3 },
    { month: 'Feb', revenue: 470000, expenses: 340000, complaints: 12, maintenance: 6, events: 2 },
    { month: 'Mar', revenue: 485000, expenses: 355000, complaints: 18, maintenance: 10, events: 4 },
    { month: 'Apr', revenue: 465000, expenses: 330000, complaints: 14, maintenance: 7, events: 3 },
    { month: 'May', revenue: 490000, expenses: 360000, complaints: 16, maintenance: 9, events: 5 },
    { month: 'Jun', revenue: 485000, expenses: 345000, complaints: 12, maintenance: 8, events: 3 },
  ];

  const modulePerformance = [
    { module: 'Maintenance', efficiency: 85, satisfaction: 4.1, issues: 8 },
    { module: 'Facilities', efficiency: 92, satisfaction: 4.4, issues: 3 },
    { module: 'Security', efficiency: 88, satisfaction: 4.0, issues: 5 },
    { module: 'Accounting', efficiency: 96, satisfaction: 4.3, issues: 2 },
    { module: 'Events', efficiency: 90, satisfaction: 4.5, issues: 1 },
    { module: 'Complaints', efficiency: 78, satisfaction: 3.8, issues: 12 }
  ];

  const reportTemplates: ReportTemplate[] = [
    {
      id: '1',
      name: 'Monthly Financial Summary',
      category: 'Financial',
      description: 'Comprehensive monthly financial report including income, expenses, and budget analysis',
      lastGenerated: '2024-12-01',
      frequency: 'Monthly',
      status: 'Active',
      recipients: ['president@society.com', 'treasurer@society.com']
    },
    {
      id: '2',
      name: 'Maintenance Performance Report',
      category: 'Operations',
      description: 'Detailed analysis of maintenance activities, costs, and resolution times',
      lastGenerated: '2024-12-10',
      frequency: 'Weekly',
      status: 'Active',
      recipients: ['maintenance@society.com', 'admin@society.com']
    },
    {
      id: '3',
      name: 'Resident Satisfaction Survey',
      category: 'Analytics',
      description: 'Survey results and satisfaction metrics across all society services',
      lastGenerated: '2024-11-15',
      frequency: 'Quarterly',
      status: 'Active',
      recipients: ['president@society.com', 'vicepresident@society.com']
    },
    {
      id: '4',
      name: 'Facility Usage Analytics',
      category: 'Operations',
      description: 'Analysis of facility bookings, usage patterns, and revenue generation',
      lastGenerated: '2024-12-05',
      frequency: 'Monthly',
      status: 'Active',
      recipients: ['admin@society.com']
    },
    {
      id: '5',
      name: 'Inventory & Asset Report',
      category: 'Operations',
      description: 'Complete inventory status, asset depreciation, and procurement analysis',
      lastGenerated: '2024-12-01',
      frequency: 'Monthly',
      status: 'Active',
      recipients: ['admin@society.com', 'accountant@society.com']
    }
  ];

  const handleCustomReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCustomReportOpen(false);
  };

  const getStatusBadge = (status: string) => {
    return status === 'Active' 
      ? <Badge className="bg-green-100 text-green-800">Active</Badge>
      : <Badge variant="secondary">Inactive</Badge>;
  };

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case 'Daily': return 'text-blue-600';
      case 'Weekly': return 'text-green-600';  
      case 'Monthly': return 'text-orange-600';
      case 'Quarterly': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold flex items-center gap-2">
            <BarChart3 className="h-6 w-6" />
            Reports & Analytics
          </h1>
          <p className="text-muted-foreground">Generate comprehensive reports and analytics</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last7days">Last 7 Days</SelectItem>
              <SelectItem value="last30days">Last 30 Days</SelectItem>
              <SelectItem value="last90days">Last 90 Days</SelectItem>
              <SelectItem value="last6months">Last 6 Months</SelectItem>
              <SelectItem value="lastyear">Last Year</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
          <Dialog open={isCustomReportOpen} onOpenChange={setIsCustomReportOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Custom Report
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[700px]">
              <DialogHeader>
                <DialogTitle>Create Custom Report</DialogTitle>
                <DialogDescription>
                  Build a custom report by selecting modules, date ranges, and visualization options.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCustomReportSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="reportName">Report Name</Label>
                  <Input 
                    id="reportName" 
                    placeholder="Enter report name"
                    value={customReport.name}
                    onChange={(e) => setCustomReport({...customReport, name: e.target.value})}
                  />
                </div>
                
                <div className="space-y-3">
                  <Label>Select Modules</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Accounting', 'Maintenance', 'Facilities', 'Events', 'Complaints', 'Inventory', 'Users', 'Security'].map((module) => (
                      <div key={module} className="flex items-center space-x-2">
                        <Checkbox 
                          id={module}
                          checked={customReport.modules.includes(module)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setCustomReport({...customReport, modules: [...customReport.modules, module]});
                            } else {
                              setCustomReport({...customReport, modules: customReport.modules.filter(m => m !== module)});
                            }
                          }}
                        />
                        <Label htmlFor={module}>{module}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fromDate">From Date</Label>
                    <Input 
                      id="fromDate" 
                      type="date"
                      value={customReport.dateRange.from}
                      onChange={(e) => setCustomReport({
                        ...customReport, 
                        dateRange: {...customReport.dateRange, from: e.target.value}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="toDate">To Date</Label>
                    <Input 
                      id="toDate" 
                      type="date"
                      value={customReport.dateRange.to}
                      onChange={(e) => setCustomReport({
                        ...customReport, 
                        dateRange: {...customReport.dateRange, to: e.target.value}
                      })}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Include Visualizations</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Trend Charts', 'Bar Charts', 'Pie Charts', 'Data Tables', 'KPI Cards', 'Comparison Charts'].map((chart) => (
                      <div key={chart} className="flex items-center space-x-2">
                        <Checkbox 
                          id={chart}
                          checked={customReport.charts.includes(chart)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setCustomReport({...customReport, charts: [...customReport.charts, chart]});
                            } else {
                              setCustomReport({...customReport, charts: customReport.charts.filter(c => c !== chart)});
                            }
                          }}
                        />
                        <Label htmlFor={chart}>{chart}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsCustomReportOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Generate Report</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="operational">Operational</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Residents</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{overallKPIs.totalResidents}</div>
                <p className="text-xs text-muted-foreground">Active residents</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                <IndianRupee className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">₹{(overallKPIs.monthlyRevenue / 100000).toFixed(1)}L</div>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-green-600" />
                  +5.2% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{overallKPIs.occupancyRate}%</div>
                <p className="text-xs text-muted-foreground">Occupied units</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Issues</CardTitle>
                <AlertCircle className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{overallKPIs.activeComplaints}</div>
                <p className="text-xs text-muted-foreground">Needs attention</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
                <Wrench className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{overallKPIs.pendingMaintenance}</div>
                <p className="text-xs text-muted-foreground">Pending tasks</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Satisfaction</CardTitle>
                <Activity className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{overallKPIs.satisfactionScore}/5</div>
                <p className="text-xs text-muted-foreground">Average rating</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Analytics Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Financial Overview</CardTitle>
                <CardDescription>Monthly revenue vs expenses trend</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [
                      `₹${(value as number / 1000).toFixed(0)}K`, 
                      name === 'revenue' ? 'Revenue' : 'Expenses'
                    ]} />
                    <Bar dataKey="revenue" fill="#10b981" name="revenue" />
                    <Bar dataKey="expenses" fill="#ef4444" name="expenses" />
                    <Line type="monotone" dataKey="revenue" stroke="#059669" strokeWidth={2} />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Module Performance</CardTitle>
                <CardDescription>Efficiency and satisfaction by module</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={modulePerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="module" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="efficiency" fill="#3b82f6" name="Efficiency %" />
                    <Bar dataKey="satisfaction" fill="#10b981" name="Satisfaction" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Operational Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Operational Metrics Trend</CardTitle>
              <CardDescription>Monthly tracking of key operational indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="complaints" stroke="#ef4444" strokeWidth={2} name="Complaints" />
                  <Line type="monotone" dataKey="maintenance" stroke="#f59e0b" strokeWidth={2} name="Maintenance" />
                  <Line type="monotone" dataKey="events" stroke="#8b5cf6" strokeWidth={2} name="Events" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Revenue Report</CardTitle>
                <CardDescription>Monthly revenue analysis</CardDescription>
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
                <CardTitle className="text-lg">Expense Analysis</CardTitle>
                <CardDescription>Detailed expense breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="utilities">Utilities</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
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
                <CardTitle className="text-lg">Budget Variance</CardTitle>
                <CardDescription>Budget vs actual comparison</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timeframe" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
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
                <CardTitle className="text-lg">Cash Flow</CardTitle>
                <CardDescription>Cash flow statement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Input type="date" placeholder="From" />
                    <Input type="date" placeholder="To" />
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
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Financial Summary Dashboard</CardTitle>
              <CardDescription>Key financial metrics and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`₹${(value as number / 1000).toFixed(0)}K`, 'Amount']} />
                    <Area type="monotone" dataKey="revenue" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="expenses" stackId="2" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>

                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Net Profit Margin</span>
                      <span className="text-lg font-bold text-green-600">28.4%</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">+2.1% from last month</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Collection Efficiency</span>
                      <span className="text-lg font-bold text-blue-600">94.2%</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Maintenance fees collected</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Outstanding Dues</span>
                      <span className="text-lg font-bold text-orange-600">₹28,500</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">From 18 residents</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="operational" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Maintenance Report</CardTitle>
                <CardDescription>Maintenance activities and costs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select period" />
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

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Facility Usage</CardTitle>
                <CardDescription>Booking patterns and revenue</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select facility" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Facilities</SelectItem>
                      <SelectItem value="clubhouse">Clubhouse</SelectItem>
                      <SelectItem value="gym">Gym</SelectItem>
                      <SelectItem value="pool">Swimming Pool</SelectItem>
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
                <CardTitle className="text-lg">Security Reports</CardTitle>
                <CardDescription>Visitor logs and incidents</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="visitors">Visitor Logs</SelectItem>
                      <SelectItem value="incidents">Incidents</SelectItem>
                      <SelectItem value="access">Access Reports</SelectItem>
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
                <CardTitle className="text-lg">Inventory Status</CardTitle>
                <CardDescription>Asset tracking and valuation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Items</SelectItem>
                      <SelectItem value="electronics">Electronics</SelectItem>
                      <SelectItem value="furniture">Furniture</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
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
                <CardTitle className="text-lg">Event Analytics</CardTitle>
                <CardDescription>Event participation and feedback</CardDescription>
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
                <CardTitle className="text-lg">Complaints Analysis</CardTitle>
                <CardDescription>Resolution time and satisfaction</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="noise">Noise</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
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

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Resident Satisfaction Trends</CardTitle>
                <CardDescription>Satisfaction scores across different services</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={[
                    { month: 'Jan', maintenance: 4.1, security: 4.0, facilities: 4.3, overall: 4.1 },
                    { month: 'Feb', maintenance: 4.2, security: 4.1, facilities: 4.4, overall: 4.2 },
                    { month: 'Mar', maintenance: 4.0, security: 3.9, facilities: 4.2, overall: 4.0 },
                    { month: 'Apr', maintenance: 4.3, security: 4.2, facilities: 4.5, overall: 4.3 },
                    { month: 'May', maintenance: 4.1, security: 4.0, facilities: 4.4, overall: 4.2 },
                    { month: 'Jun', maintenance: 4.2, security: 4.1, facilities: 4.4, overall: 4.2 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[3.5, 5]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="maintenance" stroke="#ef4444" strokeWidth={2} name="Maintenance" />
                    <Line type="monotone" dataKey="security" stroke="#3b82f6" strokeWidth={2} name="Security" />
                    <Line type="monotone" dataKey="facilities" stroke="#10b981" strokeWidth={2} name="Facilities" />
                    <Line type="monotone" dataKey="overall" stroke="#8b5cf6" strokeWidth={3} name="Overall" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cost Per Category</CardTitle>
                <CardDescription>Monthly expense distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { category: 'Utilities', amount: 125000, color: '#3b82f6' },
                        { category: 'Security', amount: 85000, color: '#10b981' },
                        { category: 'Maintenance', amount: 95000, color: '#f59e0b' },
                        { category: 'Cleaning', amount: 45000, color: '#ef4444' },
                        { category: 'Admin', amount: 35000, color: '#8b5cf6' },
                        { category: 'Others', amount: 25000, color: '#6b7280' }
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({category, percent}) => `${category} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="amount"
                    >
                      {[
                        { category: 'Utilities', amount: 125000, color: '#3b82f6' },
                        { category: 'Security', amount: 85000, color: '#10b981' },
                        { category: 'Maintenance', amount: 95000, color: '#f59e0b' },
                        { category: 'Cleaning', amount: 45000, color: '#ef4444' },
                        { category: 'Admin', amount: 35000, color: '#8b5cf6' },
                        { category: 'Others', amount: 25000, color: '#6b7280' }
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`₹${(value as number / 1000).toFixed(0)}K`, 'Amount']} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Report Templates</CardTitle>
              <CardDescription>Pre-configured report templates for common reporting needs</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Last Generated</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reportTemplates.map((template) => (
                    <TableRow key={template.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{template.name}</div>
                          <div className="text-sm text-muted-foreground">{template.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{template.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <span className={getFrequencyColor(template.frequency)}>
                          {template.frequency}
                        </span>
                      </TableCell>
                      <TableCell>
                        {template.lastGenerated ? 
                          new Date(template.lastGenerated).toLocaleDateString() : 
                          'Never'
                        }
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {template.recipients.length} recipient{template.recipients.length !== 1 ? 's' : ''}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(template.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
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

        <TabsContent value="scheduled" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Scheduled Reports</CardTitle>
                <CardDescription>Automatically generated reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">Monthly Financial Summary</h4>
                        <p className="text-sm text-muted-foreground">Generated on 1st of every month</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      Next: January 1, 2025
                    </div>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">Weekly Maintenance Report</h4>
                        <p className="text-sm text-muted-foreground">Generated every Monday</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      Next: December 23, 2024
                    </div>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">Quarterly Satisfaction Survey</h4>
                        <p className="text-sm text-muted-foreground">Generated every quarter</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      Next: March 31, 2025
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Delivery Options</CardTitle>
                <CardDescription>Configure how reports are delivered</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Default Recipients</Label>
                    <div className="space-y-2">
                      <Input placeholder="president@society.com" />
                      <Input placeholder="treasurer@society.com" />
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Recipient
                      </Button>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-3">
                    <Label>Delivery Methods</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span>Email</span>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Download className="h-4 w-4" />
                          <span>Auto Download</span>
                        </div>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Share2 className="h-4 w-4" />
                          <span>Cloud Storage</span>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}