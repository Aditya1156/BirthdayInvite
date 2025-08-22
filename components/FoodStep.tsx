import React from 'react';
import { type StepProps } from '../types';
import Card from './shared/Card';

const options = [
  { value: 'pizza', label: '🍕 Pizza' },
  { value: 'burger', label: '🍔 Burger' },
  { value: 'lollipop', label: '🍗 Chicken Lollipop' },
  { value: 'cake', label: '🍰 Bas cake chahiye mujhe' },
];

const FoodStep: React.FC<StepProps> = ({ formData, onNext, updateFormData }) => {
  const canProceed = formData.menu.length > 0;

  const handleSelect = (value: string) => {
    updateFormData({ menu: [value] });
    setTimeout(() => onNext(), 300);
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold mb-6 text-white drop-shadow-md">Step 3: Pet Pooja time!</h2>
      <div className="space-y-4">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleSelect(option.value)}
            className={`w-full text-left p-4 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-md ${
              formData.menu.includes(option.value)
                ? 'bg-yellow-500 text-white ring-4 ring-yellow-300 scale-105'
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

export default FoodStep;