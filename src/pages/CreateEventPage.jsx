import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWallet } from '@solana/wallet-adapter-react';
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { createEvent } from '../services/eventService';

export function CreateEventPage() {
  const navigate = useNavigate();
  const { connected, publicKey } = useWallet();
  const { createSession } = usePaymentContext();
  const [isCreating, setIsCreating] = useState(false);
  const [hasPaid, setHasPaid] = useState(false);
  const [formData, setFormData] = useState({
    eventName: '',
    eventDate: '',
    eventLocation: '',
    ticketSupply: '',
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.eventName.trim()) {
      newErrors.eventName = 'Event name is required';
    }
    
    if (!formData.eventDate) {
      newErrors.eventDate = 'Event date is required';
    } else {
      const selectedDate = new Date(formData.eventDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.eventDate = 'Event date cannot be in the past';
      }
    }
    
    if (!formData.eventLocation.trim()) {
      newErrors.eventLocation = 'Event location is required';
    }
    
    if (!formData.ticketSupply || formData.ticketSupply < 1) {
      newErrors.ticketSupply = 'Ticket supply must be at least 1';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!connected || !publicKey) {
      alert('Please connect your Solana wallet first');
      return;
    }

    if (!validateForm()) {
      return;
    }

    if (!hasPaid) {
      alert('Please complete payment first');
      return;
    }

    setIsCreating(true);

    try {
      const eventData = {
        ...formData,
        organizerWalletAddress: publicKey.toString(),
        ticketSupply: parseInt(formData.ticketSupply),
      };

      const event = await createEvent(eventData);
      navigate(`/event/${event.eventId}`);
    } catch (error) {
      console.error('Error creating event:', error);
      alert('Failed to create event. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  if (!connected) {
    return (
      <div className="container py-12">
        <Card className="max-w-md mx-auto text-center">
          <div className="space-y-4">
            <h2 className="headline">Connect Your Wallet</h2>
            <p className="text-text-secondary">
              Please connect your Solana wallet to create an event
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="headline text-text-primary mb-4">
            Create New Event
          </h1>
          <p className="text-text-secondary">
            Set up your event details and mint Solana NFT tickets
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Event Name"
              name="eventName"
              value={formData.eventName}
              onChange={handleInputChange}
              placeholder="Enter event name"
              error={errors.eventName}
              required
            />

            <Input
              label="Event Date"
              name="eventDate"
              type="datetime-local"
              value={formData.eventDate}
              onChange={handleInputChange}
              error={errors.eventDate}
              icon={Calendar}
              required
            />

            <Input
              label="Event Location"
              name="eventLocation"
              value={formData.eventLocation}
              onChange={handleInputChange}
              placeholder="Enter event location"
              error={errors.eventLocation}
              icon={MapPin}
              required
            />

            <Input
              label="Ticket Supply"
              name="ticketSupply"
              type="number"
              min="1"
              value={formData.ticketSupply}
              onChange={handleInputChange}
              placeholder="Number of tickets to mint"
              error={errors.ticketSupply}
              icon={Users}
              required
            />

            {/* Payment Section */}
            <div className="border-t pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary">
                      Event Creation Fee
                    </h3>
                    <p className="text-text-secondary caption">
                      $0.10 per ticket × {formData.ticketSupply || 0} tickets
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-text-primary">
                      ${(parseFloat(formData.ticketSupply || 0) * 0.10).toFixed(2)}
                    </div>
                  </div>
                </div>

                {!hasPaid ? (
                  <Button
                    type="button"
                    onClick={handlePayment}
                    variant="accent"
                    className="w-full"
                    disabled={!formData.ticketSupply || formData.ticketSupply < 1}
                  >
                    <DollarSign className="h-4 w-4 mr-2" />
                    Pay Event Creation Fee
                  </Button>
                ) : (
                  <div className="flex items-center justify-center p-3 bg-green-50 border border-green-200 rounded-lg">
                    <span className="text-green-800 font-medium">✓ Payment Completed</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/')}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isCreating || !hasPaid}
                className="flex-1"
              >
                {isCreating ? 'Creating Event...' : 'Create Event'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}