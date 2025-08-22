
import React from 'react';
import { type StepProps } from '../types';
import Card from './shared/Card';

const options = [
  { value: 'thoda', label: '😐 Thoda thoda' },
  { value: 'full', label: '😄 Full josh mein' },
  { value: 'dance', label: '🕺 Aaj to dance floor phaad denge' },
];

const ExcitementStep: React.FC<StepProps> = ({ formData, onNext, updateFormData }) => {
  const canProceed = formData.excitement !== '';

  const handleSelect = (value: string) => {
    updateFormData({ excitement: value });
    setTimeout(() => onNext(), 300);
  };
  
  return (
    <Card>
      <h2 className="text-2xl font-bold mb-6 text-white drop-shadow-md">Step 2: How Excited Are You?</h2>
      <div className="space-y-4">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleSelect(option.value)}
            className={`w-full text-left p-4 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-md ${
              formData.excitement === option.value
                ? 'bg-pink-500 text-white ring-4 ring-pink-300 scale-105'
                : 'bg-white/80 text-gray-800 hover:bg-white'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </Card>
  );
};

export default ExcitementStep;
