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
import { Switch } from './ui/switch';
import { 
  Megaphone, Plus, Search, Filter, Download, Eye, Edit, Trash2, 
  Pin, Calendar, Clock, Users, AlertCircle, Archive, Paperclip,
  Bell, BellRing, FileText, Upload, X
} from 'lucide-react';

export function NoticeBoard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [activeTab, setActiveTab] = useState('pinboard');

  const noticeStats = [
    {
      title: 'Active Notices',
      value: '8',
      icon: Pin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Urgent Notices',
      value: '3',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Total Views',
      value: '1,247',
      icon: Eye,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Archived',
      value: '25',
      icon: Archive,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    }
  ];

  const mockNotices = [
    {
      id: 1,
      title: 'Water Tank Cleaning - 15th August',
      content: 'The society water tank will be cleaned on 15th August from 9 AM to 5 PM. Water supply will be temporarily disrupted.',
      author: 'Maintenance Committee',
      category: 'Maintenance',
      priority: 'High',
      status: 'Active',
      createdDate: '2025-08-10',
      expiryDate: '2025-08-15',
      isPinned: true,
      views: 156,
      hasAttachment: true,
      notificationSent: true,
      color: 'bg-red-50 border-red-200'
    },
    {
      id: 2,
      title: 'Diwali Decoration Committee Meeting',
      content: 'All residents interested in joining the Diwali decoration committee are invited for a meeting on 20th August at 7 PM in the community hall.',
      author: 'Cultural Committee',
      category: 'Events',
      priority: 'Medium',
      status: 'Active',
      createdDate: '2025-08-12',
      expiryDate: '2025-08-20',
      isPinned: true,
      views: 89,
      hasAttachment: false,
      notificationSent: true,
      color: 'bg-orange-50 border-orange-200'
    },
    {
      id: 3,
      title: 'New Parking Rules Effective from September 1st',
      content: 'Updated parking guidelines and slot allocation system will be implemented. All residents must register their vehicles.',
      author: 'Management Committee',
      category: 'Rules',
      priority: 'High',
      status: 'Active',
      createdDate: '2025-08-14',
      expiryDate: '2025-09-01',
      isPinned: true,
      views: 203,
      hasAttachment: true,
      notificationSent: true,
      color: 'bg-blue-50 border-blue-200'
    },
    {
      id: 4,
      title: 'Gym Equipment Maintenance',
      content: 'Gym will be closed for equipment maintenance on 18th August. Inconvenience regretted.',
      author: 'Sports Committee',
      category: 'Facilities',
      priority: 'Low',
      status: 'Active',
      createdDate: '2025-08-13',
      expiryDate: '2025-08-18',
      isPinned: false,
      views: 67,
      hasAttachment: false,
      notificationSent: false,
      color: 'bg-green-50 border-green-200'
    },
    {
      id: 5,
      title: 'Annual General Meeting - September 15th',
      content: 'The Annual General Meeting is scheduled for September 15th at 6 PM. All residents are requested to attend.',
      author: 'Society Secretary',
      category: 'Meetings',
      priority: 'High',
      status: 'Active',
      createdDate: '2025-08-08',
      expiryDate: '2025-09-15',
      isPinned: true,
      views: 312,
      hasAttachment: true,
      notificationSent: true,
      color: 'bg-purple-50 border-purple-200'
    },
    {
      id: 6,
      title: 'Independence Day Celebration',
      content: 'Join us for Independence Day celebrations on August 15th at 8 AM at the main entrance.',
      author: 'Cultural Committee',
      category: 'Events',
      priority: 'Medium',
      status: 'Expired',
      createdDate: '2025-08-01',
      expiryDate: '2025-08-15',
      isPinned: false,
      views: 145,
      hasAttachment: false,
      notificationSent: true,
      color: 'bg-gray-50 border-gray-200'
    }
  ];

  const filteredNotices = mockNotices.filter(notice => {
    const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notice.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notice.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = true;
    if (filterStatus === 'active') matchesFilter = notice.status === 'Active';
    else if (filterStatus === 'expired') matchesFilter = notice.status === 'Expired';
    else if (filterStatus === 'pinned') matchesFilter = notice.isPinned;
    
    return matchesSearch && matchesFilter;
  });

  const activeNotices = mockNotices.filter(notice => notice.status === 'Active');
  const pinnedNotices = activeNotices.filter(notice => notice.isPinned);
  const regularNotices = activeNotices.filter(notice => !notice.isPinned);

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <Badge className="bg-red-100 text-red-800">High Priority</Badge>;
      case 'Medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'Low':
        return <Badge className="bg-green-100 text-green-800">Low</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'Expired':
        return <Badge className="bg-gray-100 text-gray-800">Expired</Badge>;
      case 'Draft':
        return <Badge className="bg-blue-100 text-blue-800">Draft</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const NoticeCard = ({ notice, isPinned = false }: { notice: any, isPinned?: boolean }) => (
    <Card className={`${notice.color} ${isPinned ? 'ring-2 ring-yellow-400' : ''} hover:shadow-md transition-shadow`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {notice.isPinned && <Pin className="h-4 w-4 text-yellow-600" />}
              {getPriorityBadge(notice.priority)}
              <Badge variant="outline">{notice.category}</Badge>
            </div>
            <h3 className="font-semibold leading-tight">{notice.title}</h3>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm">
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Edit className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{notice.content}</p>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>By {notice.author}</span>
            <span>{notice.views} views</span>
          </div>
          
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>Created: {notice.createdDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>Expires: {notice.expiryDate}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {notice.hasAttachment && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Paperclip className="h-3 w-3" />
                  <span>Attachment</span>
                </div>
              )}
              {notice.notificationSent && (
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <BellRing className="h-3 w-3" />
                  <span>Notified</span>
                </div>
              )}
            </div>
            {getStatusBadge(notice.status)}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Megaphone className="h-6 w-6" />
            Notice Board
          </h1>
          <p className="text-muted-foreground">Manage society notices and announcements</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create Notice
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Notice</DialogTitle>
              <DialogDescription>Enter the details for your new notice.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="noticeTitle">Notice Title</Label>
                  <Input id="noticeTitle" placeholder="Enter notice title" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="events">Events</SelectItem>
                      <SelectItem value="rules">Rules & Regulations</SelectItem>
                      <SelectItem value="facilities">Facilities</SelectItem>
                      <SelectItem value="meetings">Meetings</SelectItem>
                      <SelectItem value="general">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Notice Content</Label>
                <Textarea id="content" placeholder="Enter notice content..." rows={5} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High Priority</SelectItem>
                      <SelectItem value="medium">Medium Priority</SelectItem>
                      <SelectItem value="low">Low Priority</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiryDate">Expiry Date</Label>
                  <Input id="expiryDate" type="date" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="pinNotice">Pin to Top</Label>
                  <Switch id="pinNotice" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="sendNotification">Send Push Notification</Label>
                  <Switch id="sendNotification" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Attachments</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">Click to upload files or drag and drop</p>
                  <p className="text-xs text-gray-500">PDF, DOC, JPG, PNG up to 10MB</p>
                  <Button variant="outline" className="mt-2">
                    Choose Files
                  </Button>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button className="flex-1">Publish Notice</Button>
                <Button variant="outline" className="flex-1">Save as Draft</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {noticeStats.map((stat, index) => {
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

      {/* Tabs for different views */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pinboard">Pin Board</TabsTrigger>
          <TabsTrigger value="all">All Notices</TabsTrigger>
          <TabsTrigger value="archive">Archive</TabsTrigger>
        </TabsList>

        <TabsContent value="pinboard" className="space-y-6">
          {/* Pinned Notices */}
          {pinnedNotices.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Pin className="h-5 w-5 text-yellow-600" />
                <h3>Pinned Notices</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {pinnedNotices.map((notice) => (
                  <NoticeCard key={notice.id} notice={notice} isPinned={true} />
                ))}
              </div>
            </div>
          )}

          {/* Regular Active Notices */}
          {regularNotices.length > 0 && (
            <div className="space-y-4">
              <h3>Recent Notices</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {regularNotices.map((notice) => (
                  <NoticeCard key={notice.id} notice={notice} />
                ))}
              </div>
            </div>
          )}

          {activeNotices.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <Megaphone className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Notices</h3>
                <p className="text-gray-600 mb-4">There are no active notices to display at the moment.</p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>Create First Notice</Button>
                  </DialogTrigger>
                </Dialog>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          {/* Search and Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 flex items-center gap-2">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search notices by title, content, or category..."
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
                    <SelectItem value="all">All Notices</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                    <SelectItem value="pinned">Pinned</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* All Notices Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Notices ({filteredNotices.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Expires</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredNotices.map((notice) => (
                    <TableRow key={notice.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {notice.isPinned && <Pin className="h-4 w-4 text-yellow-600" />}
                          <div>
                            <p className="font-medium">{notice.title}</p>
                            {notice.hasAttachment && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Paperclip className="h-3 w-3" />
                                <span>Has attachment</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{notice.category}</TableCell>
                      <TableCell>{notice.author}</TableCell>
                      <TableCell>{getPriorityBadge(notice.priority)}</TableCell>
                      <TableCell>{notice.createdDate}</TableCell>
                      <TableCell>{notice.expiryDate}</TableCell>
                      <TableCell>{notice.views}</TableCell>
                      <TableCell>{getStatusBadge(notice.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Bell className="h-4 w-4" />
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

        <TabsContent value="archive" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Archive className="h-5 w-5" />
                Archived Notices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Archive className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Archive Management</h3>
                <p className="text-gray-600 mb-4">
                  Expired and archived notices are automatically moved here for reference.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-lg mx-auto">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">25</p>
                    <p className="text-sm text-gray-600">Total Archived</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">12</p>
                    <p className="text-sm text-gray-600">This Month</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">2.3GB</p>
                    <p className="text-sm text-gray-600">Storage Used</p>
                  </div>
                </div>
                <Button variant="outline" className="mt-4">
                  Browse Archive
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}