import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import { type FormData } from '../types';

interface GuestPassProps {
  formData: FormData;
  onNext: () => void;
}

const GuestPass: React.FC<GuestPassProps> = ({ formData, onNext }) => {
  const passRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    if (!passRef.current) return;

    html2canvas(passRef.current, {
      backgroundColor: null, // Preserve transparency
      scale: 2, // Higher resolution for better quality
    }).then((canvas) => {
      const link = document.createElement('a');
      link.download = `guest-pass-${formData.name.toLowerCase().replace(/\s/g, '-') || 'party-animal'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div ref={passRef} className="bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-2xl shadow-2xl text-white font-sans flex flex-col">
        <div className="p-6 border-b-2 border-dashed border-gray-600">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xl font-bold text-yellow-300">OFFICIAL GUEST PASS</h1>
            <div className="text-4xl">🎉</div>
          </div>
          <p className="text-sm text-gray-400 mb-1">ADMIT ONE</p>
          <h2 className="text-3xl font-bold break-words capitalize">{formData.name || 'Party Animal'}</h2>
        </div>

        <div className="p-6 border-b-2 border-dashed border-gray-600">
            <p className="text-sm text-gray-400 mb-1 uppercase">Gift Declaration</p>
            <p className="text-lg text-white italic">"{formData.gift || 'A big surprise!'}"</p>
        </div>

        <div className="p-6 flex-grow">
          <p className="text-lg font-semibold text-center mb-4">Arey yaar! Mazak tha!</p>
          <p className="text-center text-gray-300 mb-6">You're officially on the list!</p>
          <div className="flex justify-center items-center space-x-px h-16 bg-white rounded-lg p-2 overflow-hidden">
            <div className="w-1 h-full bg-black"></div>
            <div className="w-0.5 h-full bg-black"></div>
            <div className="w-1.5 h-full bg-black"></div>
            <div className="w-1 h-full bg-black"></div>
            <div className="w-2 h-full bg-black"></div>
            <div className="w-0.5 h-full bg-black"></div>
            <div className="w-1 h-full bg-black"></div>
            <div className="w-1.5 h-full bg-black"></div>
            <div className="w-0.5 h-full bg-black"></div>
            <div className="w-1 h-full bg-black"></div>
            <div className="w-2 h-full bg-black"></div>
            <div className="w-1 h-full bg-black"></div>
            <div className="w-0.5 h-full bg-black"></div>
            <div className="w-1.5 h-full bg-black"></div>
            <div className="w-1 h-full bg-black"></div>
            <div className="w-0.5 h-full bg-black"></div>
            <div className="w-1 h-full bg-black"></div>
            <div className="w-1.5 h-full bg-black"></div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col space-y-3">
        <button
          onClick={handleDownload}
          className="w-full bg-blue-500 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-blue-300"
        >
          Download Pass
        </button>
        <button
          onClick={onNext}
          className="w-full bg-yellow-400 text-gray-900 font-bold py-3 px-6 rounded-lg text-lg shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-yellow-300 animate-pulse-slow"
        >
          View Party Details
        </button>
      </div>
    </div>
  );
};

export default GuestPass;
