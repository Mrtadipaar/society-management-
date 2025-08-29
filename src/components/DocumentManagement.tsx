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
import { 
  FolderOpen, FileText, Upload, Search, Filter, Download, 
  Eye, Edit, Trash2, Plus, Archive, BookOpen, Calendar,
  User, Tag, Clock, Star, Share2, Copy, Lock, Unlock,
  File, Image, Video, FileSpreadsheet, FileCode, Folder,
  ChevronRight, MoreVertical, Settings, AlertCircle
} from 'lucide-react';

interface Document {
  id: string;
  name: string;
  type: 'PDF' | 'DOC' | 'XLS' | 'IMG' | 'VIDEO' | 'OTHER';
  category: string;
  size: number;
  uploadDate: string;
  lastModified: string;
  uploadedBy: string;
  tags: string[];
  version: string;
  status: 'Active' | 'Archived' | 'Draft';
  privacy: 'Public' | 'Private' | 'Restricted';
  description?: string;
  path: string;
}

interface DocumentFolder {
  id: string;
  name: string;
  parentId?: string;
  documentCount: number;
  subfolderCount: number;
  color: string;
  description?: string;
}

export function DocumentManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [currentFolder, setCurrentFolder] = useState<string | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isNewFolderOpen, setIsNewFolderOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [isDocumentDetailOpen, setIsDocumentDetailOpen] = useState(false);

  // Mock data
  const documentStats = {
    totalDocuments: 1247,
    totalFolders: 28,
    storageUsed: 2.4, // GB
    storageLimit: 10, // GB
    recentUploads: 12,
    pendingApprovals: 3
  };

  const mockFolders: DocumentFolder[] = [
    {
      id: '1',
      name: 'Society Bylaws',
      documentCount: 15,
      subfolderCount: 3,
      color: 'bg-amber-100 text-amber-800',
      description: 'Official society rules and regulations'
    },
    {
      id: '2',
      name: 'Financial Records',
      documentCount: 156,
      subfolderCount: 8,
      color: 'bg-green-100 text-green-800',
      description: 'Financial statements and accounting documents'
    },
    {
      id: '3',
      name: 'Meeting Minutes',
      documentCount: 89,
      subfolderCount: 4,
      color: 'bg-blue-100 text-blue-800',
      description: 'Minutes from society meetings and AGMs'
    },
    {
      id: '4',
      name: 'Maintenance Records',
      documentCount: 234,
      subfolderCount: 12,
      color: 'bg-orange-100 text-orange-800',
      description: 'Maintenance requests and completion reports'
    },
    {
      id: '5',
      name: 'Legal Documents',
      documentCount: 45,
      subfolderCount: 2,
      color: 'bg-red-100 text-red-800',
      description: 'Legal agreements and contracts'
    },
    {
      id: '6',
      name: 'Insurance Papers',
      documentCount: 23,
      subfolderCount: 1,
      color: 'bg-purple-100 text-purple-800',
      description: 'Insurance policies and claims'
    }
  ];

  const mockDocuments: Document[] = [
    {
      id: '1',
      name: 'Society Annual Report 2024.pdf',
      type: 'PDF',
      category: 'Financial Records',
      size: 2.4 * 1024 * 1024, // 2.4 MB
      uploadDate: '2024-12-01',
      lastModified: '2024-12-10',
      uploadedBy: 'Admin',
      tags: ['annual', 'report', '2024', 'financial'],
      version: '2.1',
      status: 'Active',
      privacy: 'Public',
      description: 'Comprehensive annual report covering all society activities and finances for 2024',
      path: '/Financial Records/Annual Reports/'
    },
    {
      id: '2',
      name: 'Updated Society Bylaws.pdf',
      type: 'PDF',
      category: 'Society Bylaws',
      size: 1.8 * 1024 * 1024,
      uploadDate: '2024-11-15',
      lastModified: '2024-11-20',
      uploadedBy: 'Secretary',
      tags: ['bylaws', 'rules', 'updated', 'official'],
      version: '3.0',
      status: 'Active',
      privacy: 'Public',
      description: 'Latest updated society bylaws approved by the committee',
      path: '/Society Bylaws/Current/'
    },
    {
      id: '3',
      name: 'AGM Minutes December 2024.docx',
      type: 'DOC',
      category: 'Meeting Minutes',
      size: 456 * 1024,
      uploadDate: '2024-12-05',
      lastModified: '2024-12-05',
      uploadedBy: 'Secretary',
      tags: ['agm', 'minutes', 'december', '2024'],
      version: '1.0',
      status: 'Active',
      privacy: 'Public',
      description: 'Minutes from the Annual General Meeting held on December 5, 2024',
      path: '/Meeting Minutes/2024/'
    },
    {
      id: '4',
      name: 'Elevator Maintenance Contract.pdf',
      type: 'PDF',
      category: 'Maintenance Records',
      size: 892 * 1024,
      uploadDate: '2024-10-20',
      lastModified: '2024-10-20',
      uploadedBy: 'Maintenance Manager',
      tags: ['elevator', 'maintenance', 'contract', 'vendor'],
      version: '1.0',
      status: 'Active',
      privacy: 'Restricted',
      description: 'Annual maintenance contract for elevator services',
      path: '/Maintenance Records/Contracts/'
    },
    {
      id: '5',
      name: 'Insurance Policy 2024-2025.pdf',
      type: 'PDF',
      category: 'Insurance Papers',
      size: 1.2 * 1024 * 1024,
      uploadDate: '2024-09-15',
      lastModified: '2024-09-15',
      uploadedBy: 'Treasurer',
      tags: ['insurance', 'policy', '2024', '2025'],
      version: '1.0',
      status: 'Active',
      privacy: 'Private',
      description: 'Comprehensive insurance policy covering the society premises',
      path: '/Insurance Papers/Policies/'
    },
    {
      id: '6',
      name: 'Budget Spreadsheet Q4 2024.xlsx',
      type: 'XLS',
      category: 'Financial Records',
      size: 234 * 1024,
      uploadDate: '2024-12-12',
      lastModified: '2024-12-14',
      uploadedBy: 'Accountant',
      tags: ['budget', 'q4', '2024', 'expenses'],
      version: '1.3',
      status: 'Draft',
      privacy: 'Private',
      description: 'Quarterly budget analysis and projections',
      path: '/Financial Records/Budgets/'
    }
  ];

  const filteredDocuments = mockDocuments.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesType = selectedType === 'all' || doc.type.toLowerCase() === selectedType.toLowerCase();
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'PDF': return <FileText className="h-5 w-5 text-red-600" />;
      case 'DOC': return <FileText className="h-5 w-5 text-blue-600" />;
      case 'XLS': return <FileSpreadsheet className="h-5 w-5 text-green-600" />;
      case 'IMG': return <Image className="h-5 w-5 text-purple-600" />;
      case 'VIDEO': return <Video className="h-5 w-5 text-pink-600" />;
      default: return <File className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'Archived':
        return <Badge className="bg-gray-100 text-gray-800">Archived</Badge>;
      case 'Draft':
        return <Badge className="bg-orange-100 text-orange-800">Draft</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPrivacyIcon = (privacy: string) => {
    switch (privacy) {
      case 'Public': return <Unlock className="h-4 w-4 text-green-600" />;
      case 'Private': return <Lock className="h-4 w-4 text-red-600" />;
      case 'Restricted': return <Lock className="h-4 w-4 text-orange-600" />;
      default: return <Lock className="h-4 w-4 text-gray-600" />;
    }
  };

  const handleViewDocument = (document: Document) => {
    setSelectedDocument(document);
    setIsDocumentDetailOpen(true);
  };

  return (
    <div className="space-y-6 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 min-h-full p-6 -m-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-semibold flex items-center gap-3 text-amber-900">
            <div className="p-2 bg-amber-200 rounded-lg">
              <BookOpen className="h-8 w-8 text-amber-800" />
            </div>
            Document Library
          </h1>
          <p className="text-amber-700 mt-1">Store and organize society documents and records</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="bg-white/70 border-amber-300 text-amber-800 hover:bg-amber-100">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button variant="outline" size="sm" className="bg-white/70 border-amber-300 text-amber-800 hover:bg-amber-100">
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white shadow-md">
                <Upload className="h-4 w-4 mr-2" />
                Add New
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] bg-gradient-to-b from-amber-50 to-orange-50">
              <DialogHeader>
                <DialogTitle className="text-amber-900">Upload New Document</DialogTitle>
                <DialogDescription className="text-amber-700">
                  Add a new document to the society library.
                </DialogDescription>
              </DialogHeader>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="documentName">Document Name</Label>
                  <Input id="documentName" placeholder="Enter document name" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bylaws">Society Bylaws</SelectItem>
                        <SelectItem value="financial">Financial Records</SelectItem>
                        <SelectItem value="minutes">Meeting Minutes</SelectItem>
                        <SelectItem value="maintenance">Maintenance Records</SelectItem>
                        <SelectItem value="legal">Legal Documents</SelectItem>
                        <SelectItem value="insurance">Insurance Papers</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="privacy">Privacy Level</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select privacy" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                        <SelectItem value="restricted">Restricted</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tags">Tags (comma separated)</Label>
                  <Input id="tags" placeholder="e.g., annual, report, 2024" />
                </div>
                <div className="border-2 border-dashed border-amber-300 rounded-lg p-6 text-center bg-white/50">
                  <Upload className="mx-auto h-12 w-12 text-amber-600 mb-4" />
                  <p className="text-amber-800">Drag & drop your file here, or click to browse</p>
                  <p className="text-sm text-amber-600 mt-1">Supported formats: PDF, DOC, XLS, JPG, PNG</p>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsUploadOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-amber-600 hover:bg-amber-700">Upload Document</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Library Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card className="bg-white/70 backdrop-blur-sm border-amber-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-700">Total Documents</p>
                <p className="text-2xl font-bold text-amber-900">{documentStats.totalDocuments}</p>
              </div>
              <FileText className="h-8 w-8 text-amber-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white/70 backdrop-blur-sm border-amber-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-700">Folders</p>
                <p className="text-2xl font-bold text-amber-900">{documentStats.totalFolders}</p>
              </div>
              <Folder className="h-8 w-8 text-amber-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-amber-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-700">Storage Used</p>
                <p className="text-2xl font-bold text-amber-900">{documentStats.storageUsed} GB</p>
                <Progress value={(documentStats.storageUsed / documentStats.storageLimit) * 100} className="mt-2 h-1" />
              </div>
              <Archive className="h-8 w-8 text-amber-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-amber-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-700">Recent Uploads</p>
                <p className="text-2xl font-bold text-amber-900">{documentStats.recentUploads}</p>
              </div>
              <Upload className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-amber-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-700">Pending Approval</p>
                <p className="text-2xl font-bold text-orange-600">{documentStats.pendingApprovals}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/70 backdrop-blur-sm border-amber-200 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-700">Storage Limit</p>
                <p className="text-2xl font-bold text-amber-900">{documentStats.storageLimit} GB</p>
              </div>
              <Settings className="h-8 w-8 text-gray-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="folders" className="space-y-6">
        <TabsList className="bg-white/70 backdrop-blur-sm border border-amber-200">
          <TabsTrigger value="folders" className="data-[state=active]:bg-amber-200 data-[state=active]:text-amber-900">Document Folders</TabsTrigger>
          <TabsTrigger value="recent" className="data-[state=active]:bg-amber-200 data-[state=active]:text-amber-900">Recent Documents</TabsTrigger>
          <TabsTrigger value="search" className="data-[state=active]:bg-amber-200 data-[state=active]:text-amber-900">Search & Browse</TabsTrigger>
          <TabsTrigger value="archive" className="data-[state=active]:bg-amber-200 data-[state=active]:text-amber-900">Archive</TabsTrigger>
        </TabsList>

        <TabsContent value="folders" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockFolders.map((folder) => (
              <Card key={folder.id} className="bg-white/80 backdrop-blur-sm border-amber-200 shadow-md hover:shadow-lg transition-shadow cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-lg ${folder.color} group-hover:scale-110 transition-transform`}>
                        <FolderOpen className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-amber-900 group-hover:text-amber-700 transition-colors">{folder.name}</h3>
                        {folder.description && (
                          <p className="text-sm text-amber-600 mt-1">{folder.description}</p>
                        )}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-amber-700">
                      <FileText className="h-4 w-4" />
                      <span>{folder.documentCount} documents</span>
                    </div>
                    <div className="flex items-center gap-2 text-amber-700">
                      <Folder className="h-4 w-4" />
                      <span>{folder.subfolderCount} folders</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <Button variant="outline" size="sm" className="bg-white/50 border-amber-300 text-amber-800 hover:bg-amber-100">
                      <Eye className="h-4 w-4 mr-2" />
                      Open
                    </Button>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        <Share2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="recent" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm border-amber-200">
            <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100 border-b border-amber-200">
              <CardTitle className="flex items-center gap-2 text-amber-900">
                <Clock className="h-5 w-5" />
                Recently Added Documents
              </CardTitle>
              <CardDescription className="text-amber-700">Latest documents added to the library</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-amber-50">
                    <TableHead className="text-amber-900">Document</TableHead>
                    <TableHead className="text-amber-900">Category</TableHead>
                    <TableHead className="text-amber-900">Size</TableHead>
                    <TableHead className="text-amber-900">Uploaded By</TableHead>
                    <TableHead className="text-amber-900">Date</TableHead>
                    <TableHead className="text-amber-900">Status</TableHead>
                    <TableHead className="text-amber-900">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockDocuments.slice(0, 6).map((doc) => (
                    <TableRow key={doc.id} className="hover:bg-amber-50/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {getFileIcon(doc.type)}
                          <div>
                            <p className="font-medium text-amber-900">{doc.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs border-amber-300 text-amber-700">{doc.type}</Badge>
                              {getPrivacyIcon(doc.privacy)}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-amber-800">{doc.category}</TableCell>
                      <TableCell className="text-amber-800">{formatFileSize(doc.size)}</TableCell>
                      <TableCell className="text-amber-800">{doc.uploadedBy}</TableCell>
                      <TableCell className="text-amber-800">{new Date(doc.uploadDate).toLocaleDateString()}</TableCell>
                      <TableCell>{getStatusBadge(doc.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm" onClick={() => handleViewDocument(doc)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4" />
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

        <TabsContent value="search" className="space-y-6">
          {/* Search and Filter Bar */}
          <Card className="bg-white/80 backdrop-blur-sm border-amber-200">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-amber-600" />
                  <Input
                    placeholder="Search documents by name or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/70 border-amber-300 focus:ring-amber-500"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48 bg-white/70 border-amber-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Society Bylaws">Society Bylaws</SelectItem>
                    <SelectItem value="Financial Records">Financial Records</SelectItem>
                    <SelectItem value="Meeting Minutes">Meeting Minutes</SelectItem>
                    <SelectItem value="Maintenance Records">Maintenance Records</SelectItem>
                    <SelectItem value="Legal Documents">Legal Documents</SelectItem>
                    <SelectItem value="Insurance Papers">Insurance Papers</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-48 bg-white/70 border-amber-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="doc">DOC</SelectItem>
                    <SelectItem value="xls">XLS</SelectItem>
                    <SelectItem value="img">Images</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Search Results */}
          <Card className="bg-white/80 backdrop-blur-sm border-amber-200">
            <CardHeader>
              <CardTitle className="text-amber-900">Search Results ({filteredDocuments.length})</CardTitle>
              <CardDescription className="text-amber-700">Documents matching your search criteria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDocuments.map((doc) => (
                  <Card key={doc.id} className="bg-white/60 border-amber-200 hover:bg-white/80 hover:shadow-md transition-all cursor-pointer group">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        {getFileIcon(doc.type)}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-amber-900 group-hover:text-amber-700 transition-colors truncate">{doc.name}</h4>
                          <p className="text-sm text-amber-600 mt-1">{doc.category}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-amber-600">{formatFileSize(doc.size)}</span>
                            <span className="text-xs text-amber-600">•</span>
                            <span className="text-xs text-amber-600">v{doc.version}</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {doc.tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs border-amber-300 text-amber-700">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleViewDocument(doc)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="archive" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm border-amber-200">
            <CardHeader className="bg-gradient-to-r from-gray-100 to-gray-200 border-b border-amber-200">
              <CardTitle className="flex items-center gap-2 text-gray-800">
                <Archive className="h-5 w-5" />
                Archived Documents
              </CardTitle>
              <CardDescription className="text-gray-600">Documents that have been archived or are no longer active</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Archive className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">No Archived Documents</h3>
                <p className="text-gray-500 mb-4">Documents that are archived will appear here</p>
                <Button variant="outline" className="bg-white/70 border-amber-300 text-amber-800 hover:bg-amber-100">
                  <Settings className="h-4 w-4 mr-2" />
                  Archive Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Document Detail Dialog */}
      <Dialog open={isDocumentDetailOpen} onOpenChange={setIsDocumentDetailOpen}>
        <DialogContent className="sm:max-w-[700px] bg-gradient-to-b from-amber-50 to-orange-50">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-amber-900">
              {selectedDocument && getFileIcon(selectedDocument.type)}
              Document Details
            </DialogTitle>
          </DialogHeader>
          {selectedDocument && (
            <ScrollArea className="max-h-[60vh]">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-amber-900 text-lg">{selectedDocument.name}</h3>
                  <p className="text-amber-700 mt-1">{selectedDocument.description}</p>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm text-amber-700">Category</Label>
                      <p className="text-amber-900">{selectedDocument.category}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-amber-700">File Size</Label>
                      <p className="text-amber-900">{formatFileSize(selectedDocument.size)}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-amber-700">Version</Label>
                      <p className="text-amber-900">v{selectedDocument.version}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm text-amber-700">Status</Label>
                      <div className="mt-1">{getStatusBadge(selectedDocument.status)}</div>
                    </div>
                    <div>
                      <Label className="text-sm text-amber-700">Privacy Level</Label>
                      <div className="flex items-center gap-2 mt-1">
                        {getPrivacyIcon(selectedDocument.privacy)}
                        <span className="text-amber-900">{selectedDocument.privacy}</span>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm text-amber-700">Uploaded By</Label>
                      <p className="text-amber-900">{selectedDocument.uploadedBy}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm text-amber-700">File Path</Label>
                  <div className="flex items-center gap-2 mt-1 p-2 bg-amber-100 rounded text-sm">
                    <FolderOpen className="h-4 w-4 text-amber-600" />
                    <span className="text-amber-800">{selectedDocument.path}</span>
                  </div>
                </div>

                <div>
                  <Label className="text-sm text-amber-700">Tags</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedDocument.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-amber-300 text-amber-700">
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="text-sm text-amber-700">Upload Date</Label>
                    <p className="text-amber-800 flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(selectedDocument.uploadDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-amber-700">Last Modified</Label>
                    <p className="text-amber-800 flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {new Date(selectedDocument.lastModified).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollArea>
          )}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDocumentDetailOpen(false)}>
              Close
            </Button>
            <Button className="bg-amber-600 hover:bg-amber-700">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}