import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { CreateEventPage } from './pages/CreateEventPage';
import { EventDashboardPage } from './pages/EventDashboardPage';
import { ClaimTicketPage } from './pages/ClaimTicketPage';
import { ScannerPage } from './pages/ScannerPage';

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create-event" element={<CreateEventPage />} />
        <Route path="/event/:eventId" element={<EventDashboardPage />} />
        <Route path="/claim/:ticketId" element={<ClaimTicketPage />} />
        <Route path="/scanner" element={<ScannerPage />} />
      </Routes>
    </AppShell>
  );
}

export default App;