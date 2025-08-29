import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';
import { Building2, AlertCircle } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: { username: string; role: string }) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Mock authentication - only President and Vice President allowed
    const validUsers = {
      'president': { password: 'admin123', role: 'President' },
      'vicepresident': { password: 'admin123', role: 'Vice President' }
    };

    setTimeout(() => {
      if (validUsers[username.toLowerCase() as keyof typeof validUsers] && 
          validUsers[username.toLowerCase() as keyof typeof validUsers].password === password) {
        onLogin({ 
          username, 
          role: validUsers[username.toLowerCase() as keyof typeof validUsers].role 
        });
      } else {
        setError('Invalid credentials. Only President and Vice President can access this system.');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
            <Building2 className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Society Management System</h1>
            <p className="text-muted-foreground">Admin Panel</p>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </Button>

            <div className="text-center">
              <a href="#" className="text-sm text-primary hover:underline">
                Forgot Password?
              </a>
            </div>

            <div className="text-xs text-muted-foreground text-center mt-4">
              <p>Demo Credentials:</p>
              <p>Username: president | Password: admin123</p>
              <p>Username: vicepresident | Password: admin123</p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}