import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Scan, Ticket, Shield, Smartphone, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export function HomePage() {
  const features = [
    {
      icon: Ticket,
      title: 'Solana Ticket Generator',
      description: 'Create unique, verifiable NFT tickets on the Solana blockchain with custom event details and QR codes.',
    },
    {
      icon: Smartphone,
      title: 'Wallet Integration',
      description: 'Seamlessly distribute tickets to attendee wallets including Phantom, Solflare, and other Solana-compatible wallets.',
    },
    {
      icon: Scan,
      title: 'Mobile Scanner',
      description: 'Verify ticket authenticity in real-time with our lightweight mobile scanner app that checks against the blockchain.',
    },
    {
      icon: Shield,
      title: 'Secure & Dynamic QR',
      description: 'Generate cryptographically linked QR codes tied to specific wallet addresses with time-based validity checks.',
    },
  ];

  return (
    <div className="container py-12">
      {/* Hero Section */}
      <div className="text-center space-y-8 mb-16">
        <div className="space-y-4">
          <h1 className="display text-text-primary">
            SolanaTicket Master
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Mint, distribute, and scan Solana-based tickets with ease. 
            Create secure, verifiable NFT tickets for your events with blockchain technology.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/create-event">
            <Button size="lg" className="w-full sm:w-auto">
              <Plus className="h-5 w-5 mr-2" />
              Create Event
            </Button>
          </Link>
          <Link to="/scanner">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <Scan className="h-5 w-5 mr-2" />
              Open Scanner
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="space-y-12">
        <div className="text-center">
          <h2 className="headline text-text-primary mb-4">
            Powerful Features for Event Organizers
          </h2>
          <p className="text-text-secondary">
            Everything you need to create, distribute, and verify blockchain-based event tickets
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} variant="event" className="h-full">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-text-primary">
                      {feature.title}
                    </h3>
                    <p className="text-text-secondary">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mt-16 space-y-8">
        <div className="text-center">
          <h2 className="headline text-text-primary mb-4">
            Why Choose Blockchain Ticketing?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
              <Shield className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary">
              Fraud Prevention
            </h3>
            <p className="text-text-secondary">
              Eliminate fake tickets with blockchain verification and cryptographic security.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
              <Zap className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary">
              Instant Verification
            </h3>
            <p className="text-text-secondary">
              Real-time ticket validation with immediate blockchain confirmation.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
              <Smartphone className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary">
              Mobile First
            </h3>
            <p className="text-text-secondary">
              Seamless mobile experience for both organizers and attendees.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}