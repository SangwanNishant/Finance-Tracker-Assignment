import React from 'react';
import { Navbar } from './Navbar';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans transition-colors duration-300">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 sm:px-8 py-8 flex flex-col gap-8">
        {children}
      </main>
    </div>
  );
};
