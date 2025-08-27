import { v4 as uuidv4 } from 'uuid';

// Mock storage for events (in production, this would be Supabase)
let events = [];

export async function createEvent(eventData) {
  const event = {
    eventId: uuidv4(),
    ...eventData,
    mintedTicketCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  events.push(event);
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return event;
}

export async function getEvent(eventId) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const event = events.find(e => e.eventId === eventId);
  if (!event) {
    throw new Error('Event not found');
  }
  
  return event;
}

export async function getAllEvents() {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return events;
}

export async function updateEvent(eventId, updates) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const eventIndex = events.findIndex(e => e.eventId === eventId);
  if (eventIndex === -1) {
    throw new Error('Event not found');
  }
  
  events[eventIndex] = {
    ...events[eventIndex],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  
  return events[eventIndex];
}