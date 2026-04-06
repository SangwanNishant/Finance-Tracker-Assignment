import React, { useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { Moon, Sun, Shield, ShieldAlert, LayoutDashboard } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { theme, role, toggleTheme, setRole } = useStore();

  // Sync theme to document root
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  const toggleRole = () => {
    setRole(role === 'ADMIN' ? 'VIEWER' : 'ADMIN');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-8 flex h-16 items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-xl text-primary">
            <LayoutDashboard className="h-5 w-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">FinDash</h1>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleRole}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              role === 'ADMIN' 
                ? 'bg-destructive/10 text-destructive hover:bg-destructive/20' 
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            {role === 'ADMIN' ? <ShieldAlert className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
            <span className="hidden sm:inline">{role} MODE</span>
          </button>

          <div className="h-6 w-px bg-border"></div>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
