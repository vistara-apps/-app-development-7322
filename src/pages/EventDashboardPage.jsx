import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useWallet } from '@solana/wallet-adapter-react';
import { Calendar, MapPin, Users, Ticket, Plus, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { QRCodeDisplay } from '../components/ui/QRCodeDisplay';
import { getEvent } from '../services/eventService';
import { getTicketsByEvent, mintTicket } from '../services/ticketService';

export function EventDashboardPage() {
  const { eventId } = useParams();
  const { connected, publicKey } = useWallet();
  const [event, setEvent] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [minting, setMinting] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    loadEventData();
  }, [eventId]);

  const loadEventData = async () => {
    try {
      const [eventData, ticketsData] = await Promise.all([
        getEvent(eventId),
        getTicketsByEvent(eventId)
      ]);
      setEvent(eventData);
      setTickets(ticketsData);
    } catch (error) {
      console.error('Error loading event data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMintTicket = async () => {
    if (!connected || !publicKey) {
      alert('Please connect your wallet');
      return;
    }

    if (!event || tickets.length >= event.ticketSupply) {
      alert('All tickets have been minted');
      return;
    }

    setMinting(true);
    try {
      const ticketData = {
        eventId: event.eventId,
        mintedToWallet: publicKey.toString(),
      };

      const newTicket = await mintTicket(ticketData);
      setTickets(prev => [...prev, newTicket]);
      setSelectedTicket(newTicket);
    } catch (error) {
      console.error('Error minting ticket:', error);
      alert('Failed to mint ticket. Please try again.');
    } finally {
      setMinting(false);
    }
  };

  const generateClaimLink = (ticket) => {
    return `${window.location.origin}/claim/${ticket.ticketId}`;
  };

  if (loading) {
    return (
      <div className="container py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-text-secondary">Loading event...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container py-12">
        <Card className="max-w-md mx-auto text-center">
          <div className="space-y-4">
            <h2 className="headline">Event Not Found</h2>
            <p className="text-text-secondary">
              The event you're looking for doesn't exist or has been removed.
            </p>
            <Link to="/">
              <Button>Go Home</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="space-y-8">
        {/* Event Header */}
        <Card>
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="space-y-2">
                <h1 className="headline text-text-primary">{event.eventName}</h1>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-text-secondary">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    {new Date(event.eventDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    {event.eventLocation}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    {tickets.length} / {event.ticketSupply} minted
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button
                  onClick={handleMintTicket}
                  disabled={minting || tickets.length >= event.ticketSupply}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  {minting ? 'Minting...' : 'Mint Ticket'}
                </Button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Tickets Minted</span>
                <span>{tickets.length} / {event.ticketSupply}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${(tickets.length / event.ticketSupply) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tickets List */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-text-primary">Minted Tickets</h2>
            
            {tickets.length === 0 ? (
              <Card>
                <div className="text-center py-8">
                  <Ticket className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                  <p className="text-text-secondary">No tickets minted yet</p>
                </div>
              </Card>
            ) : (
              <div className="space-y-4">
                {tickets.map((ticket) => (
                  <Card 
                    key={ticket.ticketId}
                    className={`cursor-pointer transition-colors ${
                      selectedTicket?.ticketId === ticket.ticketId 
                        ? 'border-primary bg-primary/5' 
                        : 'hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedTicket(ticket)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="font-medium text-text-primary">
                          Ticket #{ticket.ticketId.slice(-8)}
                        </p>
                        <p className="text-sm text-text-secondary">
                          Wallet: {ticket.mintedToWallet.slice(0, 8)}...{ticket.mintedToWallet.slice(-8)}
                        </p>
                        <p className="text-xs text-text-secondary">
                          Minted: {new Date(ticket.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          ticket.isScanned 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {ticket.isScanned ? 'Used' : 'Valid'}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            navigator.clipboard.writeText(generateClaimLink(ticket));
                            alert('Claim link copied!');
                          }}
                          className="text-primary hover:text-primary/80"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* QR Code Display */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-text-primary">Ticket QR Code</h2>
            
            {selectedTicket ? (
              <div className="space-y-4">
                <QRCodeDisplay value={selectedTicket.qrCodeData} />
                <Card>
                  <div className="space-y-3">
                    <h3 className="font-medium text-text-primary">Ticket Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Ticket ID:</span>
                        <span className="font-mono">{selectedTicket.ticketId.slice(-12)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">NFT Address:</span>
                        <span className="font-mono">{selectedTicket.nftMintAddress.slice(0, 12)}...</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Status:</span>
                        <span className={
                          selectedTicket.isScanned ? 'text-green-600' : 'text-blue-600'
                        }>
                          {selectedTicket.isScanned ? 'Used' : 'Valid'}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-text-primary">
                    Share Claim Link:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={generateClaimLink(selectedTicket)}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                    />
                    <Button
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(generateClaimLink(selectedTicket));
                        alert('Link copied!');
                      }}
                    >
                      Copy
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <Card>
                <div className="text-center py-8">
                  <p className="text-text-secondary">Select a ticket to view its QR code</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}