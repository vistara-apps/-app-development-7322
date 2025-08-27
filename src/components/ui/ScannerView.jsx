import React, { useRef, useEffect, useState } from 'react';
import QrScanner from 'qr-scanner';
import { Card } from './Card';
import { Button } from './Button';

export function ScannerView({ onScan, isScanning, onToggleScanning }) {
  const videoRef = useRef(null);
  const qrScannerRef = useRef(null);
  const [hasCamera, setHasCamera] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isScanning && videoRef.current && !qrScannerRef.current) {
      startScanner();
    }

    return () => {
      if (qrScannerRef.current) {
        qrScannerRef.current.destroy();
        qrScannerRef.current = null;
      }
    };
  }, [isScanning]);

  const startScanner = async () => {
    try {
      qrScannerRef.current = new QrScanner(
        videoRef.current,
        (result) => {
          onScan(result.data);
        },
        {
          onDecodeError: (err) => {
            // Ignore decode errors (they happen constantly while scanning)
          },
          highlightScanRegion: true,
          highlightCodeOutline: true,
        }
      );

      await qrScannerRef.current.start();
      setError(null);
    } catch (err) {
      console.error('Scanner error:', err);
      setError('Failed to start camera. Please check camera permissions.');
      setHasCamera(false);
    }
  };

  const stopScanner = () => {
    if (qrScannerRef.current) {
      qrScannerRef.current.stop();
      qrScannerRef.current.destroy();
      qrScannerRef.current = null;
    }
  };

  const handleToggle = () => {
    if (isScanning) {
      stopScanner();
    }
    onToggleScanning();
  };

  if (!hasCamera && error) {
    return (
      <Card>
        <div className="text-center py-8 space-y-4">
          <div className="text-red-500 text-lg">📷</div>
          <h3 className="font-semibold text-text-primary">Camera Access Required</h3>
          <p className="text-text-secondary text-sm">{error}</p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="font-semibold text-text-primary mb-2">QR Code Scanner</h3>
          <p className="text-text-secondary text-sm">
            {isScanning ? 'Point camera at ticket QR code' : 'Click start to begin scanning'}
          </p>
        </div>

        <div className="relative">
          <video
            ref={videoRef}
            className={`w-full h-64 bg-black rounded-lg ${isScanning ? 'block' : 'hidden'}`}
            style={{ objectFit: 'cover' }}
          />
          
          {!isScanning && (
            <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="text-4xl text-text-secondary">📱</div>
                <p className="text-text-secondary">Camera preview will appear here</p>
              </div>
            </div>
          )}
        </div>

        <div className="text-center">
          <Button onClick={handleToggle}>
            {isScanning ? 'Stop Scanner' : 'Start Scanner'}
          </Button>
        </div>
      </div>
    </Card>
  );
}