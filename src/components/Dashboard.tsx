import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Users, UserCheck, Shield, IndianRupee, Calendar, Wrench, Activity } from 'lucide-react';

interface DashboardProps {
  user: { username: string; role: string };
}

export function Dashboard({ user }: DashboardProps) {
  const dashboardStats = [
    {
      title: 'Total Society Members',
      value: '248',
      icon: Users,
      change: '+12 this month',
      color: 'text-blue-600'
    },
    {
      title: 'Guests/Outsiders Today',
      value: '15',
      icon: UserCheck,
      change: '3 currently inside',
      color: 'text-green-600'
    },
    {
      title: 'Security Guards Present',
      value: '3/4',
      icon: Shield,
      change: '1 absent today',
      color: 'text-orange-600'
    },
    {
      title: 'Total Fund This Year',
      value: '₹12,45,000',
      icon: IndianRupee,
      change: '+₹45,000 this month',
      color: 'text-purple-600'
    }
  ];

  const recentEvents = [
    { title: 'Diwali Celebration', date: '2025-08-15', status: 'Upcoming' },
    { title: 'Monthly Maintenance Due', date: '2025-08-01', status: 'Active' },
    { title: 'Society Meeting', date: '2025-07-25', status: 'Completed' }
  ];

  const recentActivity = [
    { action: 'New maintenance payment received', user: 'Flat 304', time: '2 hours ago' },
    { action: 'Guest visitor registered', user: 'Security', time: '4 hours ago' },
    { action: 'Complaint resolved', user: 'Admin', time: '6 hours ago' },
    { action: 'New notice published', user: user.username, time: '1 day ago' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg">
        <h1 className="text-2xl font-bold">Welcome back, {user.role}!</h1>
        <p className="text-blue-100">Here's what's happening in your society today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardStats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                  </div>
                  <IconComponent className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Latest Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Latest Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentEvents.map((event, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{event.title}</p>
                    <p className="text-sm text-muted-foreground">{event.date}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    event.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                    event.status === 'Active' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {event.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Maintenance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="h-5 w-5" />
              Pending Maintenance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-orange-600">23</p>
                <p className="text-sm text-muted-foreground">Pending Payments</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-600">₹1,15,000</p>
                <p className="text-sm text-muted-foreground">Total Amount Due</p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg">
                <p className="text-sm text-red-800">5 payments overdue by more than 30 days</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Log */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent Activity Log
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 border-l-4 border-blue-200 bg-blue-50/50">
                <div>
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">by {activity.user}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}