import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Ticket } from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <header className="bg-surface shadow-sm border-b">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Ticket className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text-primary">SolanaTicket Master</h1>
                <p className="text-sm text-text-secondary">Mint, distribute, and scan Solana-based tickets</p>
              </div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>
      
      <main className="container py-8">
        {children}
      </main>
    </div>
  );
}