
import React from 'react';
import { type StepProps } from '../types';
import Card from './shared/Card';

const NameStep: React.FC<StepProps> = ({ formData, onNext, updateFormData }) => {
  const canProceed = formData.name.trim() !== '';

  return (
    <Card>
      <h2 className="text-2xl font-bold mb-6 text-white drop-shadow-md">Step 1: Who's this party animal?</h2>
      <input
        type="text"
        value={formData.name}
        onChange={(e) => updateFormData({ name: e.target.value })}
        placeholder="Apna naam likh de warna gift cancel samjho 😤"
        className="w-full px-4 py-3 rounded-lg border-2 border-transparent bg-white/50 focus:bg-white focus:border-pink-400 focus:outline-none transition-colors duration-300 placeholder-gray-600"
      />
      <button
        onClick={onNext}
        disabled={!canProceed}
        className="mt-6 w-full bg-pink-500 text-white font-bold py-3 px-6 rounded-lg text-xl shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
      >
        Next
      </button>
    </Card>
  );
};

export default NameStep;
