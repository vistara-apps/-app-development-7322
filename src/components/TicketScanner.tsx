import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Camera, AlertCircle, CheckCircle } from 'lucide-react';
import QrScanner from 'qr-scanner';

interface TicketScannerProps {
  onBack: () => void;
}

interface ScanResult {
  type: 'success' | 'error' | 'invalid';
  message: string;
  ticketData?: any;
}

export function TicketScanner({ onBack }: TicketScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [hasCamera, setHasCamera] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const qrScannerRef = useRef<QrScanner | null>(null);

  useEffect(() => {
    return () => {
      if (qrScannerRef.current) {
        qrScannerRef.current.stop();
        qrScannerRef.current.destroy();
      }
    };
  }, []);

  const startScanning = async () => {
    if (!videoRef.current) return;

    try {
      // Check if camera is available
      const hasCamera = await QrScanner.hasCamera();
      if (!hasCamera) {
        setHasCamera(false);
        return;
      }

      setIsScanning(true);
      setScanResult(null);

      qrScannerRef.current = new QrScanner(
        videoRef.current,
        (result) => handleScanResult(result.data),
        {
          highlightScanRegion: true,
          highlightCodeOutline: true,
        }
      );

      await qrScannerRef.current.start();
    } catch (error) {
      console.error('Failed to start scanner:', error);
      setScanResult({
        type: 'error',
        message: 'Failed to access camera. Please check permissions.'
      });
      setIsScanning(false);
    }
  };

  const stopScanning = () => {
    if (qrScannerRef.current) {
      qrScannerRef.current.stop();
    }
    setIsScanning(false);
  };

  const handleScanResult = async (qrData: string) => {
    stopScanning();

    try {
      // Parse QR code data
      const ticketData = JSON.parse(qrData);
      
      // Validate ticket structure
      if (!ticketData.ticketId || !ticketData.eventId || !ticketData.nftMintAddress) {
        setScanResult({
          type: 'invalid',
          message: 'Invalid ticket format'
        });
        return;
      }

      // Simulate blockchain verification
      const isValid = await verifyTicketOnChain(ticketData);
      
      if (isValid) {
        setScanResult({
          type: 'success',
          message: 'Valid ticket! Entry approved.',
          ticketData
        });
      } else {
        setScanResult({
          type: 'error',
          message: 'Ticket verification failed. This ticket may be invalid or already used.'
        });
      }
    } catch (error) {
      setScanResult({
        type: 'invalid',
        message: 'Invalid QR code format'
      });
    }
  };

  const verifyTicketOnChain = async (ticketData: any): Promise<boolean> => {
    // Simulate blockchain verification delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate random verification result for demo
    return Math.random() > 0.2; // 80% success rate for demo
  };

  const resetScanner = () => {
    setScanResult(null);
  };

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
          <h2 className="text-3xl font-semibold text-text-primary">Ticket Scanner</h2>
          <p className="text-text-secondary mt-1">Scan QR codes to verify Solana tickets</p>
        </div>
      </div>

      <div className="space-y-6">
        {!hasCamera ? (
          <div className="card text-center py-12">
            <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-text-primary mb-2">Camera Not Available</h3>
            <p className="text-text-secondary">Please ensure camera permissions are enabled.</p>
          </div>
        ) : (
          <>
            <div className="card">
              <div className="relative">
                <video
                  ref={videoRef}
                  className="w-full aspect-square object-cover rounded-md bg-gray-100"
                  playsInline
                  muted
                />
                
                {!isScanning && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 rounded-md">
                    <button
                      onClick={startScanning}
                      className="btn btn-primary flex items-center space-x-2"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Start Scanning</span>
                    </button>
                  </div>
                )}

                {isScanning && (
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={stopScanning}
                      className="btn btn-secondary"
                    >
                      Stop
                    </button>
                  </div>
                )}
              </div>

              {isScanning && (
                <div className="mt-4 text-center">
                  <p className="text-text-secondary">Point camera at ticket QR code</p>
                </div>
              )}
            </div>

            {scanResult && (
              <div className={`card ${
                scanResult.type === 'success' ? 'bg-green-50 border-green-200' :
                scanResult.type === 'error' ? 'bg-red-50 border-red-200' :
                'bg-yellow-50 border-yellow-200'
              }`}>
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    scanResult.type === 'success' ? 'bg-green-500' :
                    scanResult.type === 'error' ? 'bg-red-500' :
                    'bg-yellow-500'
                  }`}>
                    {scanResult.type === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-white" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-white" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h4 className={`font-medium ${
                      scanResult.type === 'success' ? 'text-green-800' :
                      scanResult.type === 'error' ? 'text-red-800' :
                      'text-yellow-800'
                    }`}>
                      {scanResult.type === 'success' ? 'Entry Approved' :
                       scanResult.type === 'error' ? 'Entry Denied' :
                       'Invalid Ticket'}
                    </h4>
                    <p className={`text-sm ${
                      scanResult.type === 'success' ? 'text-green-600' :
                      scanResult.type === 'error' ? 'text-red-600' :
                      'text-yellow-600'
                    }`}>
                      {scanResult.message}
                    </p>

                    {scanResult.ticketData && (
                      <div className="mt-3 text-xs text-gray-600">
                        <div>Ticket ID: {scanResult.ticketData.ticketId}</div>
                        <div>Event ID: {scanResult.ticketData.eventId}</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <button
                    onClick={resetScanner}
                    className="btn btn-primary w-full"
                  >
                    Scan Another Ticket
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}