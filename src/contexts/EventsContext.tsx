import React, { createContext, useContext, useState, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';

export interface Event {
  eventId: string;
  organizerWalletAddress: string;
  eventName: string;
  eventDate: string;
  eventLocation: string;
  ticketSupply: number;
  mintedTicketCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Ticket {
  ticketId: string;
  eventId: string;
  mintedToWallet: string;
  nftMintAddress: string;
  qrCodeData: string;
  isScanned: boolean;
  scannedAt?: string;
  createdAt: string;
}

interface CreateEventData {
  eventName: string;
  eventDate: string;
  eventLocation: string;
  ticketSupply: number;
}

interface EventsContextType {
  events: Event[];
  tickets: Ticket[];
  createEvent: (data: CreateEventData) => Promise<void>;
  mintTicket: (eventId: string, walletAddress: string) => Promise<Ticket>;
  verifyTicket: (ticketId: string) => Promise<boolean>;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<Event[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const createEvent = async (data: CreateEventData): Promise<void> => {
    const now = new Date().toISOString();
    const eventId = uuidv4();
    
    const newEvent: Event = {
      eventId,
      organizerWalletAddress: 'demo-wallet-address', // This would come from connected wallet
      eventName: data.eventName,
      eventDate: data.eventDate,
      eventLocation: data.eventLocation,
      ticketSupply: data.ticketSupply,
      mintedTicketCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setEvents(prev => [...prev, newEvent]);
  };

  const mintTicket = async (eventId: string, walletAddress: string): Promise<Ticket> => {
    const ticketId = uuidv4();
    const nftMintAddress = `mint_${ticketId}`;
    
    const qrCodeData = JSON.stringify({
      ticketId,
      eventId,
      nftMintAddress,
      walletAddress,
      timestamp: Date.now()
    });

    const newTicket: Ticket = {
      ticketId,
      eventId,
      mintedToWallet: walletAddress,
      nftMintAddress,
      qrCodeData,
      isScanned: false,
      createdAt: new Date().toISOString(),
    };

    // Simulate blockchain minting delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setTickets(prev => [...prev, newTicket]);
    
    // Update event minted count
    setEvents(prev => prev.map(event => 
      event.eventId === eventId 
        ? { ...event, mintedTicketCount: event.mintedTicketCount + 1 }
        : event
    ));

    return newTicket;
  };

  const verifyTicket = async (ticketId: string): Promise<boolean> => {
    // Simulate blockchain verification
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const ticket = tickets.find(t => t.ticketId === ticketId);
    return ticket ? !ticket.isScanned : false;
  };

  return (
    <EventsContext.Provider value={{
      events,
      tickets,
      createEvent,
      mintTicket,
      verifyTicket
    }}>
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventsProvider');
  }
  return context;
}