import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { EventCreation } from './components/EventCreation';
import { EventList } from './components/EventList';
import { TicketScanner } from './components/TicketScanner';
import { EventsProvider } from './contexts/EventsContext';
import { WalletProvider } from './contexts/WalletContext';

type AppView = 'events' | 'create' | 'scanner';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('events');

  const renderContent = () => {
    switch (currentView) {
      case 'create':
        return <EventCreation onBack={() => setCurrentView('events')} />;
      case 'scanner':
        return <TicketScanner onBack={() => setCurrentView('events')} />;
      default:
        return (
          <EventList 
            onCreateEvent={() => setCurrentView('create')}
            onOpenScanner={() => setCurrentView('scanner')}
          />
        );
    }
  };

  return (
    <WalletProvider>
      <EventsProvider>
        <AppShell>
          {renderContent()}
        </AppShell>
      </EventsProvider>
    </WalletProvider>
  );
}

export default App;