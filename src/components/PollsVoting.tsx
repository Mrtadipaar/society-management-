import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Progress } from './ui/progress';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Vote, Plus, Clock, Users, CheckCircle, XCircle, BarChart3, TrendingUp, Calendar } from 'lucide-react';

interface Poll {
  id: string;
  title: string;
  description: string;
  options: string[];
  votes: { [key: string]: number };
  totalVotes: number;
  status: 'active' | 'closed' | 'scheduled';
  deadline: string;
  isAnonymous: boolean;
  createdBy: string;
  createdAt: string;
}

const mockPolls: Poll[] = [
  {
    id: '1',
    title: 'Gym Equipment Purchase',
    description: 'Which gym equipment should we prioritize for purchase?',
    options: ['Treadmill', 'Rowing Machine', 'Weight Set', 'Yoga Mats'],
    votes: { 'Treadmill': 45, 'Rowing Machine': 23, 'Weight Set': 67, 'Yoga Mats': 34 },
    totalVotes: 169,
    status: 'active',
    deadline: '2024-12-30',
    isAnonymous: false,
    createdBy: 'Admin',
    createdAt: '2024-12-15'
  },
  {
    id: '2',
    title: 'Society Event Theme',
    description: 'Choose the theme for our New Year celebration',
    options: ['Bollywood Night', 'International Cuisine', 'Cultural Heritage', 'Sports Fest'],
    votes: { 'Bollywood Night': 89, 'International Cuisine': 56, 'Cultural Heritage': 34, 'Sports Fest': 21 },
    totalVotes: 200,
    status: 'closed',
    deadline: '2024-12-20',
    isAnonymous: true,
    createdBy: 'Event Committee',
    createdAt: '2024-12-10'
  },
  {
    id: '3',
    title: 'Security Guard Shift Change',
    description: 'Should we implement 3-shift security instead of 2-shift?',
    options: ['Yes, implement 3-shift', 'No, keep current 2-shift'],
    votes: { 'Yes, implement 3-shift': 78, 'No, keep current 2-shift': 45 },
    totalVotes: 123,
    status: 'active',
    deadline: '2025-01-05',
    isAnonymous: false,
    createdBy: 'Security Committee',
    createdAt: '2024-12-18'
  }
];

const participationData = [
  { month: 'Jul', participation: 65 },
  { month: 'Aug', participation: 72 },
  { month: 'Sep', participation: 58 },
  { month: 'Oct', participation: 84 },
  { month: 'Nov', participation: 91 },
  { month: 'Dec', participation: 87 }
];

const COLORS = ['#8B5CF6', '#A78BFA', '#C4B5FD', '#DDD6FE', '#EDE9FE'];

export function PollsVoting() {
  const [polls, setPolls] = useState<Poll[]>(mockPolls);
  const [selectedPoll, setSelectedPoll] = useState<Poll | null>(null);
  const [newPoll, setNewPoll] = useState({
    title: '',
    description: '',
    options: ['', ''],
    deadline: '',
    isAnonymous: false
  });
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const addOption = () => {
    setNewPoll(prev => ({
      ...prev,
      options: [...prev.options, '']
    }));
  };

  const updateOption = (index: number, value: string) => {
    setNewPoll(prev => ({
      ...prev,
      options: prev.options.map((opt, i) => i === index ? value : opt)
    }));
  };

  const removeOption = (index: number) => {
    if (newPoll.options.length > 2) {
      setNewPoll(prev => ({
        ...prev,
        options: prev.options.filter((_, i) => i !== index)
      }));
    }
  };

  const createPoll = () => {
    const poll: Poll = {
      id: Date.now().toString(),
      title: newPoll.title,
      description: newPoll.description,
      options: newPoll.options.filter(opt => opt.trim() !== ''),
      votes: {},
      totalVotes: 0,
      status: 'active',
      deadline: newPoll.deadline,
      isAnonymous: newPoll.isAnonymous,
      createdBy: 'Admin',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setPolls(prev => [poll, ...prev]);
    setNewPoll({ title: '', description: '', options: ['', ''], deadline: '', isAnonymous: false });
    setIsCreateDialogOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'closed': return 'bg-gray-500';
      case 'scheduled': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const activePolls = polls.filter(poll => poll.status === 'active').length;
  const totalVotesThisMonth = polls.reduce((sum, poll) => sum + poll.totalVotes, 0);
  const avgParticipation = Math.round(totalVotesThisMonth / polls.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-xl">
              <Vote className="h-8 w-8 text-purple-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Polls & Voting</h1>
              <p className="text-gray-600">Engage residents in decision making through democratic voting</p>
            </div>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                Create Poll
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Poll</DialogTitle>
                <DialogDescription>
                  Create a new poll to gather resident opinions and feedback
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Poll Title</Label>
                  <Input
                    id="title"
                    value={newPoll.title}
                    onChange={(e) => setNewPoll(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Enter poll title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newPoll.description}
                    onChange={(e) => setNewPoll(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Provide additional context for the poll"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Poll Options</Label>
                  {newPoll.options.map((option, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={option}
                        onChange={(e) => updateOption(index, e.target.value)}
                        placeholder={`Option ${index + 1}`}
                      />
                      {newPoll.options.length > 2 && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeOption(index)}
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button variant="outline" onClick={addOption} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Option
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Deadline</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={newPoll.deadline}
                      onChange={(e) => setNewPoll(prev => ({ ...prev, deadline: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Anonymous Voting</Label>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={newPoll.isAnonymous}
                        onCheckedChange={(checked) => setNewPoll(prev => ({ ...prev, isAnonymous: checked }))}
                      />
                      <span className="text-sm text-gray-600">Enable anonymous voting</span>
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={createPoll} className="bg-purple-600 hover:bg-purple-700">
                  Create Poll
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Polls</CardTitle>
              <Vote className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{activePolls}</div>
              <p className="text-xs text-muted-foreground">Currently running</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Votes</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{totalVotesThisMonth}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Participation</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{avgParticipation}</div>
              <p className="text-xs text-muted-foreground">Votes per poll</p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">84%</div>
              <p className="text-xs text-muted-foreground">Polls completed</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                Participation Trends
              </CardTitle>
              <CardDescription>Monthly voting participation rates</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={participationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="participation" 
                    stroke="#8B5CF6" 
                    strokeWidth={3}
                    dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {selectedPoll && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-purple-600" />
                  Poll Results: {selectedPoll.title}
                </CardTitle>
                <CardDescription>Current voting distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={selectedPoll.options.map((option, index) => ({
                        name: option,
                        value: selectedPoll.votes[option] || 0
                      }))}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {selectedPoll.options.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Polls List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {polls.map((poll) => (
            <Card 
              key={poll.id} 
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selectedPoll?.id === poll.id ? 'ring-2 ring-purple-500' : ''
              }`}
              onClick={() => setSelectedPoll(poll)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{poll.title}</CardTitle>
                    <CardDescription className="mt-1">{poll.description}</CardDescription>
                  </div>
                  <Badge className={`${getStatusColor(poll.status)} text-white`}>
                    {poll.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {poll.options.map((option, index) => {
                    const votes = poll.votes[option] || 0;
                    const percentage = poll.totalVotes > 0 ? (votes / poll.totalVotes) * 100 : 0;
                    return (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{option}</span>
                          <span className="text-gray-600">{votes} votes</span>
                        </div>
                        <Progress value={percentage} className="h-2" />
                      </div>
                    );
                  })}
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{poll.totalVotes} total votes</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>Ends {poll.deadline}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>By {poll.createdBy}</span>
                  <span>{poll.isAnonymous ? 'Anonymous' : 'Public'} voting</span>
                </div>
                
                {poll.status === 'active' && (
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Cast Vote
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}