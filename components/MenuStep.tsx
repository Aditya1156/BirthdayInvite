import React, { useEffect } from 'react';
import { type StepProps } from '../types';
import Card from './shared/Card';

const categories = [
  'Indian Veg Varieties',
  'Roti Varieties',
  'Chinese Veg Starters',
  'Tandoor Veg Starters',
  'Rice Varieties',
  'Chinese Veg Rice And Noodles',
  'Dhaba Indian Combos',
  'Dal Varieties',
  'Punjabi Dhaba Specials',
  'Beverages, Lassi And More',
  'Dhaba Jain Menu',
  'Soup',
  'Dhaba Chinese Combos',
  'Accompaniments',
];

const MenuStep: React.FC<StepProps> = ({ formData, onNext, updateFormData }) => {
  const selectedCount = formData.menu.length;

  const handleSelect = (category: string) => {
    const isSelected = formData.menu.includes(category);
    let newMenu: string[];

    if (isSelected) {
      newMenu = formData.menu.filter((item) => item !== category);
    } else {
      if (selectedCount < 2) {
        newMenu = [...formData.menu, category];
      } else {
        return;
      }
    }
    updateFormData({ menu: newMenu });
  };

  useEffect(() => {
    if (formData.menu.length === 2) {
      setTimeout(() => onNext(), 500);
    }
  }, [formData.menu, onNext]);

  return (
    <Card>
      <h2 className="text-2xl font-bold mb-2 text-white drop-shadow-md">Step 3: Pet Pooja time!</h2>
      <p className="text-white/80 mb-6">Pick any two cuisines for the party menu. ({selectedCount}/2)</p>
      <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-2">
        {categories.map((category) => {
          const isSelected = formData.menu.includes(category);
          const isDisabled = !isSelected && selectedCount >= 2;
          return (
            <button
              key={category}
              onClick={() => handleSelect(category)}
              disabled={isDisabled}
              className={`w-full text-center p-3 rounded-lg text-sm font-semibold transition-all duration-200 transform hover:scale-105 shadow-md disabled:cursor-not-allowed disabled:opacity-50 disabled:scale-100 ${
                isSelected
                  ? 'bg-purple-600 text-white ring-4 ring-purple-300 scale-105'
                  : 'bg-white/80 text-gray-800 hover:bg-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </Card>
  );
};

export default MenuStep;