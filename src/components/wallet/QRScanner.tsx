import React, { useEffect, useRef, useState } from 'react';
import { BrowserQRCodeReader, IScannerControls } from '@zxing/browser';
import { X, Upload } from 'lucide-react';

interface QRScannerProps {
  onScan: (result: string) => void;
  onClose: () => void;
}

const QRScanner: React.FC<QRScannerProps> = ({ onScan, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const controlsRef = useRef<IScannerControls | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cameraAvailable, setCameraAvailable] = useState(true);

  useEffect(() => {
    const codeReader = new BrowserQRCodeReader();
    let mounted = true;

    const startScanning = async () => {
      try {
        const videoInputDevices = await BrowserQRCodeReader.listVideoInputDevices();
        
        if (videoInputDevices.length === 0) {
          setCameraAvailable(false);
          setError('No camera found. Please use the upload option.');
          return;
        }

        const selectedDeviceId = videoInputDevices[0].deviceId;

        const controls = await codeReader.decodeFromVideoDevice(
          selectedDeviceId,
          videoRef.current!,
          (result) => {
            if (result && mounted) {
              onScan(result.getText());
              onClose();
            }
          }
        );

        controlsRef.current = controls;
      } catch (err) {
        console.error('Camera error:', err);
        setCameraAvailable(false);
        setError('Failed to access camera. Please use the upload option.');
      }
    };

    startScanning();

    return () => {
      mounted = false;
      if (controlsRef.current) {
        controlsRef.current.stop();
        controlsRef.current = null;
      }
    };
  }, [onScan, onClose]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const codeReader = new BrowserQRCodeReader();
      const img = new Image();
      img.src = URL.createObjectURL(file);
      
      await new Promise((resolve) => {
        img.onload = resolve;
      });

      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0);

      const result = await codeReader.decodeFromImageElement(img);
      if (result) {
        onScan(result.getText());
        onClose();
      }
    } catch (err) {
      console.error('QR code reading error:', err);
      setError('Failed to read QR code from image. Please try another image.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-secondary-800 rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
            Scan QR Code
          </h3>
          <button
            onClick={() => {
              if (controlsRef.current) {
                controlsRef.current.stop();
              }
              onClose();
            }}
            className="text-secondary-500 hover:text-secondary-700 dark:text-gray-400 dark:hover:text-gray-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error ? (
          <div className="text-center text-error-500 dark:text-error-400 p-4 mb-4">
            {error}
          </div>
        ) : null}

        {cameraAvailable && (
          <div className="relative aspect-square bg-black rounded-lg overflow-hidden mb-4">
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 border-2 border-primary-500 opacity-50" />
          </div>
        )}

        <div className="flex flex-col items-center">
          <p className="text-sm text-secondary-600 dark:text-gray-400 text-center mb-4">
            {cameraAvailable 
              ? 'Position the QR code within the frame to scan'
              : 'Upload a QR code image to scan'
            }
          </p>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          
          <button
            onClick={() => fileInputRef.current?.click()}
            className="btn btn-secondary flex items-center"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload QR Code
          </button>
        </div>
      </div>
    </div>
  );
};

export default QRScanner;