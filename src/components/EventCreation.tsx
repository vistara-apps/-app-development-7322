import React, { useState } from 'react';
import { ArrowLeft, Calendar, MapPin, Users, Ticket } from 'lucide-react';
import { useEvents } from '../contexts/EventsContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface EventCreationProps {
  onBack: () => void;
}

export function EventCreation({ onBack }: EventCreationProps) {
  const [formData, setFormData] = useState({
    eventName: '',
    eventDate: '',
    eventLocation: '',
    ticketSupply: ''
  });
  
  const [isCreating, setIsCreating] = useState(false);
  const [hasPaid, setHasPaid] = useState(false);
  const { createEvent } = useEvents();
  const { createSession } = usePaymentContext();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setHasPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!hasPaid) {
      alert('Please complete payment to create your event.');
      return;
    }

    setIsCreating(true);
    
    try {
      await createEvent({
        eventName: formData.eventName,
        eventDate: new Date(formData.eventDate).toISOString(),
        eventLocation: formData.eventLocation,
        ticketSupply: parseInt(formData.ticketSupply)
      });
      
      onBack();
    } catch (error) {
      console.error('Failed to create event:', error);
      alert('Failed to create event. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  const isFormValid = formData.eventName && formData.eventDate && formData.eventLocation && formData.ticketSupply;
  const ticketCost = parseInt(formData.ticketSupply || '0') * 0.01;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center space-x-4 mb-8">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-3xl font-semibold text-text-primary">Create New Event</h2>
          <p className="text-text-secondary mt-1">Set up your Solana-based ticketing event</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="eventName" className="block text-sm font-medium text-text-primary mb-2">
                Event Name
              </label>
              <div className="relative">
                <Ticket className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  id="eventName"
                  name="eventName"
                  value={formData.eventName}
                  onChange={handleInputChange}
                  className="input pl-10"
                  placeholder="Enter event name"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="eventDate" className="block text-sm font-medium text-text-primary mb-2">
                Event Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="datetime-local"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleInputChange}
                  className="input pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="eventLocation" className="block text-sm font-medium text-text-primary mb-2">
                Event Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  id="eventLocation"
                  name="eventLocation"
                  value={formData.eventLocation}
                  onChange={handleInputChange}
                  className="input pl-10"
                  placeholder="Enter event location"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="ticketSupply" className="block text-sm font-medium text-text-primary mb-2">
                Total Tickets
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  id="ticketSupply"
                  name="ticketSupply"
                  value={formData.ticketSupply}
                  onChange={handleInputChange}
                  className="input pl-10"
                  placeholder="Number of tickets to mint"
                  min="1"
                  max="10000"
                  required
                />
              </div>
            </div>

            {isFormValid && (
              <div className="bg-accent/10 border border-accent/20 rounded-md p-4">
                <h4 className="font-medium text-text-primary mb-2">Pricing Summary</h4>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span>Tickets to mint:</span>
                    <span>{formData.ticketSupply}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cost per ticket:</span>
                    <span>$0.01</span>
                  </div>
                  <div className="flex justify-between font-medium border-t pt-2 mt-2">
                    <span>Total cost:</span>
                    <span>${ticketCost.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex space-x-4">
              {!hasPaid ? (
                <button
                  type="button"
                  onClick={handlePayment}
                  disabled={!isFormValid}
                  className="btn btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Pay ${ticketCost.toFixed(2)} to Create Event
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isCreating}
                  className="btn btn-primary flex-1 disabled:opacity-50"
                >
                  {isCreating ? 'Creating Event...' : 'Create Event & Mint Tickets'}
                </button>
              )}
              
              <button
                type="button"
                onClick={onBack}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {hasPaid && (
          <div className="card bg-green-50 border-green-200">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">✓</span>
              </div>
              <div>
                <h4 className="font-medium text-green-800">Payment Successful</h4>
                <p className="text-green-600 text-sm">You can now create your event and mint tickets</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}