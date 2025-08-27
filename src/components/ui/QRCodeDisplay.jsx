import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { Card } from './Card';

export function QRCodeDisplay({ value, size = 200, className }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current && value) {
      QRCode.toCanvas(canvasRef.current, value, {
        width: size,
        margin: 2,
        color: {
          dark: '#1e293b',
          light: '#ffffff',
        },
      }, (error) => {
        if (error) console.error('QR Code generation error:', error);
      });
    }
  }, [value, size]);

  if (!value) {
    return (
      <Card className={className}>
        <div className="flex items-center justify-center h-48">
          <p className="text-text-secondary">No QR code data</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <div className="flex flex-col items-center space-y-4">
        <canvas ref={canvasRef} />
        <p className="caption text-text-secondary text-center">
          Scan this QR code for ticket verification
        </p>
      </div>
    </Card>
  );
}