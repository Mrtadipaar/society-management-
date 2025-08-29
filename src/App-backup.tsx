import React, { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { AdminSidebar } from './components/AdminSidebar';
import { renderPage } from './utils/pageRenderer';

interface User {
  username: string;
  role: string;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('dashboard');
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onLogout={handleLogout}
        user={user}
      />
      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-6 pt-16 md:pt-6">
          {renderPage(currentPage, user)}
        </div>
      </main>
    </div>
  );
}
