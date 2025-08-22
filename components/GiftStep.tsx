import React from 'react';
import { type StepProps } from '../types';
import Card from './shared/Card';

const GiftStep: React.FC<StepProps> = ({ formData, onNext, updateFormData }) => {
  const canProceed = formData.gift.trim() !== '';

  return (
    <Card>
      <h2 className="text-2xl font-bold mb-6 text-white drop-shadow-md">Step 4: The Important Question!</h2>
      <textarea
        value={formData.gift}
        onChange={(e) => updateFormData({ gift: e.target.value })}
        placeholder="Tu kya gift laa raha hai? (Sach sach bata warna mummy se pooch lunga)"
        rows={3}
        className="w-full px-4 py-3 rounded-lg border-2 border-transparent bg-white/50 focus:bg-white focus:border-purple-400 focus:outline-none transition-colors duration-300 placeholder-gray-600"
      />
      <button
        onClick={onNext}
        disabled={!canProceed}
        className="mt-6 w-full bg-purple-600 text-white font-bold py-3 px-6 rounded-lg text-xl shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
      >
        Finish!
      </button>
    </Card>
  );
};

export default GiftStep;