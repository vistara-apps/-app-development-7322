import React from 'react';
import { Plus, Scan, Calendar, MapPin, Users } from 'lucide-react';
import { useEvents } from '../contexts/EventsContext';
import { format } from 'date-fns';

interface EventListProps {
  onCreateEvent: () => void;
  onOpenScanner: () => void;
}

export function EventList({ onCreateEvent, onOpenScanner }: EventListProps) {
  const { events } = useEvents();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-text-primary">Your Events</h2>
          <p className="text-text-secondary mt-1">Manage your Solana-based ticket events</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={onOpenScanner}
            className="btn btn-outline flex items-center space-x-2"
          >
            <Scan className="w-4 h-4" />
            <span>Scanner</span>
          </button>
          <button
            onClick={onCreateEvent}
            className="btn btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Event</span>
          </button>
        </div>
      </div>

      {events.length === 0 ? (
        <div className="card text-center py-12">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-text-primary mb-2">No events yet</h3>
          <p className="text-text-secondary mb-6">Create your first event to start minting Solana tickets</p>
          <button
            onClick={onCreateEvent}
            className="btn btn-primary"
          >
            Create Your First Event
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div key={event.eventId} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-text-primary">{event.eventName}</h3>
                <span className="px-2 py-1 bg-accent/10 text-accent text-sm rounded-md">
                  {event.mintedTicketCount}/{event.ticketSupply} minted
                </span>
              </div>
              
              <div className="space-y-3 text-sm text-text-secondary">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{format(new Date(event.eventDate), 'PPP')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>{event.eventLocation}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>{event.ticketSupply} total tickets</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-text-secondary">
                    Created {format(new Date(event.createdAt), 'MMM d, yyyy')}
                  </span>
                  <button className="text-primary hover:text-primary/80 text-sm font-medium">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}