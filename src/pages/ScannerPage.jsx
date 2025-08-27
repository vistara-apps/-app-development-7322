import React, { useState } from 'react';
import { Scan, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ScannerView } from '../components/ui/ScannerView';
import { verifyTicket, markTicketAsScanned } from '../services/ticketService';
import { getEvent } from '../services/eventService';

export function ScannerPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [scanHistory, setScanHistory] = useState([]);

  const handleScan = async (qrData) => {
    if (isVerifying) return; // Prevent multiple scans
    
    setIsVerifying(true);
    setScanResult(null);

    try {
      // Verify the ticket
      const verification = await verifyTicket(qrData);
      
      let eventData = null;
      if (verification.valid && verification.ticket) {
        try {
          eventData = await getEvent(verification.ticket.eventId);
        } catch (err) {
          console.error('Error loading event data:', err);
        }
      }

      const result = {
        qrData,
        verification,
        event: eventData,
        timestamp: new Date().toISOString(),
      };

      setScanResult(result);
      
      // Add to history
      setScanHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 scans

      // If valid, mark as scanned
      if (verification.valid && verification.ticket) {
        await markTicketAsScanned(verification.ticket.ticketId);
      }

    } catch (error) {
      console.error('Error verifying ticket:', error);
      setScanResult({
        qrData,
        verification: { valid: false, reason: 'Verification failed' },
        event: null,
        timestamp: new Date().toISOString(),
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const handleToggleScanning = () => {
    setIsScanning(!isScanning);
    if (isScanning) {
      setScanResult(null);
    }
  };

  const clearResults = () => {
    setScanResult(null);
    setScanHistory([]);
  };

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <Scan className="h-16 w-16 text-primary mx-auto" />
          <h1 className="headline text-text-primary">Ticket Scanner</h1>
          <p className="text-text-secondary">
            Scan Solana ticket QR codes to verify authenticity and grant entry
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Scanner */}
          <div className="space-y-6">
            <ScannerView
              onScan={handleScan}
              isScanning={isScanning}
              onToggleScanning={handleToggleScanning}
            />

            {isVerifying && (
              <Card>
                <div className="text-center py-6">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-text-secondary">Verifying ticket on blockchain...</p>
                </div>
              </Card>
            )}
          </div>

          {/* Results */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-text-primary">Scan Results</h2>
              {scanHistory.length > 0 && (
                <Button variant="outline" size="sm" onClick={clearResults}>
                  Clear History
                </Button>
              )}
            </div>

            {/* Current Result */}
            {scanResult && (
              <Card className={`border-2 ${
                scanResult.verification.valid 
                  ? 'border-green-200 bg-green-50' 
                  : 'border-red-200 bg-red-50'
              }`}>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    {scanResult.verification.valid ? (
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    ) : (
                      <XCircle className="h-8 w-8 text-red-600" />
                    )}
                    <div>
                      <h3 className={`font-semibold ${
                        scanResult.verification.valid ? 'text-green-800' : 'text-red-800'
                      }`}>
                        {scanResult.verification.valid ? 'Valid Ticket' : 'Invalid Ticket'}
                      </h3>
                      <p className={`text-sm ${
                        scanResult.verification.valid ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {scanResult.verification.reason || 'Entry approved'}
                      </p>
                    </div>
                  </div>

                  {scanResult.event && scanResult.verification.ticket && (
                    <div className="space-y-2 text-sm">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-text-secondary">Event:</span>
                          <p className="font-medium">{scanResult.event.eventName}</p>
                        </div>
                        <div>
                          <span className="text-text-secondary">Date:</span>
                          <p className="font-medium">
                            {new Date(scanResult.event.eventDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <span className="text-text-secondary">Ticket ID:</span>
                          <p className="font-mono text-xs">
                            {scanResult.verification.ticket.ticketId.slice(-12)}
                          </p>
                        </div>
                        <div>
                          <span className="text-text-secondary">Holder:</span>
                          <p className="font-mono text-xs">
                            {scanResult.verification.ticket.mintedToWallet.slice(0, 8)}...
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="text-xs text-text-secondary">
                    Scanned: {new Date(scanResult.timestamp).toLocaleString()}
                  </div>
                </div>
              </Card>
            )}

            {/* Scan History */}
            {scanHistory.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-medium text-text-primary">Recent Scans</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {scanHistory.map((scan, index) => (
                    <Card 
                      key={index}
                      className={`p-4 ${
                        scan.verification.valid 
                          ? 'border-green-200' 
                          : 'border-red-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {scan.verification.valid ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-600" />
                          )}
                          <span className={`text-sm font-medium ${
                            scan.verification.valid ? 'text-green-800' : 'text-red-800'
                          }`}>
                            {scan.verification.valid ? 'Valid' : 'Invalid'}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-text-secondary">
                          <Clock className="h-3 w-3" />
                          <span>{new Date(scan.timestamp).toLocaleTimeString()}</span>
                        </div>
                      </div>
                      {scan.event && (
                        <p className="text-sm text-text-secondary mt-1">
                          {scan.event.eventName}
                        </p>
                      )}
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {!scanResult && scanHistory.length === 0 && (
              <Card>
                <div className="text-center py-8">
                  <Scan className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                  <p className="text-text-secondary">
                    Start scanning QR codes to see verification results
                  </p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}