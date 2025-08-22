
import React from 'react';
import Card from './shared/Card';

interface LandingPageProps {
  onNext: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNext }) => {
  return (
    <Card>
      <div className="animate-bounce text-6xl mb-4">🥳</div>
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white drop-shadow-lg">
        Tu Aaya? Bas Party Ban Gayi!
      </h1>
      <p className="text-lg text-white/80 mb-8">
        Get ready for the most epic birthday bash ever!
      </p>
      <button
        onClick={onNext}
        className="w-full bg-white text-purple-600 font-bold py-3 px-6 rounded-lg text-xl shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-pink-300"
      >
        Start Your Invite!
      </button>
    </Card>
  );
};

export default LandingPage;
