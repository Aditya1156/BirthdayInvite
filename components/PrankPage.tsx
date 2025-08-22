
import React from 'react';
import Card from './shared/Card';

interface PrankPageProps {
  onNext: () => void;
}

const PrankPage: React.FC<PrankPageProps> = ({ onNext }) => {
  return (
    <Card>
      <div className="text-6xl mb-4 animate-pulse">❌</div>
      <h1 className="text-3xl md:text-5xl font-extrabold text-red-700 drop-shadow-lg mb-4">
        Sorry! You are not invited
      </h1>
      <p className="text-lg text-gray-700 mb-8">
        Looks like there was a mix-up... or was there?
      </p>
      <button
        onClick={onNext}
        className="w-full bg-gray-800 text-white font-bold py-3 px-6 rounded-lg text-xl shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-gray-500"
      >
        Kyu? Click to Know
      </button>
    </Card>
  );
};

export default PrankPage;
