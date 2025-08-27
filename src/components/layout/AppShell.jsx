import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Ticket, Scan, Plus, Home } from 'lucide-react';
import { WalletConnectButton } from '../ui/WalletConnectButton';

export function AppShell({ children }) {
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Create Event', href: '/create-event', icon: Plus },
    { name: 'Scanner', href: '/scanner', icon: Scan },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <Ticket className="h-8 w-8 text-primary" />
                <span className="headline text-primary">SolanaTicket Master</span>
              </Link>
              
              <nav className="hidden md:flex space-x-6">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            
            <WalletConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t">
        <div className="container">
          <div className="py-8">
            <div className="text-center text-text-secondary caption">
              © 2024 SolanaTicket Master. Mint, distribute, and scan Solana-based tickets with ease.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}