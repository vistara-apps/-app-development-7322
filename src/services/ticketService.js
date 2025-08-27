import { v4 as uuidv4 } from 'uuid';

// Mock storage for tickets (in production, this would be Supabase)
let tickets = [];

export async function mintTicket(ticketData) {
  const ticket = {
    ticketId: uuidv4(),
    ...ticketData,
    nftMintAddress: `${uuidv4()}-mint-address`, // Mock NFT address
    qrCodeData: generateQRCodeData(ticketData),
    isScanned: false,
    scannedAt: null,
    createdAt: new Date().toISOString(),
  };

  tickets.push(ticket);
  
  // Simulate blockchain minting delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  return ticket;
}

export async function getTicket(ticketId) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const ticket = tickets.find(t => t.ticketId === ticketId);
  if (!ticket) {
    throw new Error('Ticket not found');
  }
  
  return ticket;
}

export async function getTicketsByEvent(eventId) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return tickets.filter(t => t.eventId === eventId);
}

export async function verifyTicket(qrCodeData) {
  // Simulate blockchain verification delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const ticket = tickets.find(t => t.qrCodeData === qrCodeData);
  if (!ticket) {
    return { valid: false, reason: 'Ticket not found' };
  }
  
  if (ticket.isScanned) {
    return { valid: false, reason: 'Ticket already used', ticket };
  }
  
  return { valid: true, ticket };
}

export async function markTicketAsScanned(ticketId) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const ticketIndex = tickets.findIndex(t => t.ticketId === ticketId);
  if (ticketIndex === -1) {
    throw new Error('Ticket not found');
  }
  
  tickets[ticketIndex] = {
    ...tickets[ticketIndex],
    isScanned: true,
    scannedAt: new Date().toISOString(),
  };
  
  return tickets[ticketIndex];
}

function generateQRCodeData(ticketData) {
  // Generate a unique QR code data string
  return `SOLANA-TICKET:${ticketData.eventId}:${ticketData.ticketId}:${Date.now()}`;
}