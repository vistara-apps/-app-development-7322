import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useWallet } from '@solana/wallet-adapter-react';
import { Ticket, Download } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { QRCodeDisplay } from '../components/ui/QRCodeDisplay';
import { getTicket } from '../services/ticketService';
import { getEvent } from '../services/eventService';

export function ClaimTicketPage() {
  const { ticketId } = useParams();
  const { connected, publicKey } = useWallet();
  const [ticket, setTicket] = useState(null);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(false);

  useEffect(() => {
    loadTicketData();
  }, [ticketId]);

  const loadTicketData = async () => {
    try {
      const ticketData = await getTicket(ticketId);
      setTicket(ticketData);
      
      const eventData = await getEvent(ticketData.eventId);
      setEvent(eventData);
    } catch (error) {
      console.error('Error loading ticket data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClaimTicket = async () => {
    if (!connected || !publicKey) {
      alert('Please connect your wallet');
      return;
    }

    setClaiming(true);
    try {
      // Simulate transferring NFT to user's wallet
      await new Promise(resolve => setTimeout(resolve, 2000));
      setClaimed(true);
    } catch (error) {
      console.error('Error claiming ticket:', error);
      alert('Failed to claim ticket. Please try again.');
    } finally {
      setClaiming(false);
    }
  };

  const downloadTicket = () => {
    // Create a simple text file with ticket details
    const ticketInfo = `
SolanaTicket Master - Event Ticket

Event: ${event?.eventName}
Date: ${event?.eventDate ? new Date(event.eventDate).toLocaleDateString() : 'TBD'}
Location: ${event?.eventLocation}
Ticket ID: ${ticket?.ticketId}
NFT Address: ${ticket?.nftMintAddress}

Keep this ticket safe and present the QR code at the event entrance.
    `.trim();

    const blob = new Blob([ticketInfo], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket-${ticket?.ticketId?.slice(-8)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-text-secondary">Loading ticket...</p>
        </div>
      </div>
    );
  }

  if (!ticket || !event) {
    return (
      <div className="container py-12">
        <Card className="max-w-md mx-auto text-center">
          <div className="space-y-4">
            <h2 className="headline">Ticket Not Found</h2>
            <p className="text-text-secondary">
              The ticket you're looking for doesn't exist or has been removed.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <Ticket className="h-16 w-16 text-primary mx-auto" />
          <h1 className="headline text-text-primary">Claim Your Ticket</h1>
          <p className="text-text-secondary">
            Your Solana NFT ticket for {event.eventName}
          </p>
        </div>

        {/* Event Info */}
        <Card>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-text-primary">{event.eventName}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-text-secondary">Date:</span>
                <p className="font-medium">{new Date(event.eventDate).toLocaleDateString()}</p>
              </div>
              <div>
                <span className="text-text-secondary">Location:</span>
                <p className="font-medium">{event.eventLocation}</p>
              </div>
              <div>
                <span className="text-text-secondary">Ticket ID:</span>
                <p className="font-mono font-medium">{ticket.ticketId.slice(-12)}</p>
              </div>
              <div>
                <span className="text-text-secondary">Status:</span>
                <p className={`font-medium ${ticket.isScanned ? 'text-green-600' : 'text-blue-600'}`}>
                  {ticket.isScanned ? 'Used' : 'Valid'}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Claim Section */}
        {!claimed ? (
          <Card>
            <div className="text-center space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-text-primary">Ready to Claim</h3>
                <p className="text-text-secondary">
                  Connect your Solana wallet to receive this NFT ticket
                </p>
              </div>

              {connected ? (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Connected:</strong> {publicKey?.toString().slice(0, 8)}...{publicKey?.toString().slice(-8)}
                    </p>
                  </div>
                  <Button
                    onClick={handleClaimTicket}
                    disabled={claiming}
                    className="w-full"
                  >
                    {claiming ? 'Claiming Ticket...' : 'Claim Ticket NFT'}
                  </Button>
                </div>
              ) : (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    Please connect your Solana wallet using the button in the header
                  </p>
                </div>
              )}
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Success Message */}
            <Card>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl">✓</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-green-800">Ticket Claimed Successfully!</h3>
                  <p className="text-green-600">
                    The NFT ticket has been transferred to your wallet
                  </p>
                </div>
              </div>
            </Card>

            {/* QR Code */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-primary text-center">Your Ticket QR Code</h3>
              <QRCodeDisplay value={ticket.qrCodeData} />
              <div className="text-center">
                <Button onClick={downloadTicket} variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Ticket Info
                </Button>
              </div>
            </div>

            {/* Instructions */}
            <Card>
              <div className="space-y-3">
                <h4 className="font-semibold text-text-primary">Event Entry Instructions</h4>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li>• Save the QR code to your device or keep this page bookmarked</li>
                  <li>• Present the QR code at the event entrance for scanning</li>
                  <li>• The ticket is now in your Solana wallet as an NFT</li>
                  <li>• Each ticket can only be used once for entry</li>
                </ul>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}