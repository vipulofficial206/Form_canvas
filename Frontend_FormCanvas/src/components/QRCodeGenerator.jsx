import React from 'react';
import { toast } from 'react-toastify';

const QRCodeGenerator = ({ formId }) => {
  if (!formId) return null;

  const url = `http://localhost:5173/form/fill/${formId}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
    url
  )}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy link');
    }
  };

  const downloadQR = async () => {
    try {
      const response = await fetch(qrCodeUrl);
      const blob = await response.blob();

      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `form-${formId}-qr.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    } catch (err) {
      toast.error('Failed to download QR code');
    }
  };

  return (
    <div className="flex flex-col items-center mt-4">
      <img src={qrCodeUrl} alt="QR Code" className="mb-2 border rounded" />
      <p className="text-sm mb-2 break-all text-center">{url}</p>

      <div className="flex gap-4">
        <button
          onClick={copyLink}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded"
        >
          Copy Link
        </button>

        <button
          onClick={downloadQR}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded"
        >
          Download QR
        </button>
      </div>
    </div>
  );
};

export default QRCodeGenerator;
