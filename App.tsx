import React, { useState, useCallback } from 'react';
import { Step, FormData } from './types';
import LandingPage from './components/LandingPage';
import NameStep from './components/NameStep';
import ExcitementStep from './components/ExcitementStep';
import MenuStep from './components/MenuStep';
import GiftStep from './components/GiftStep';
import PrankPage from './components/PrankPage';
import GuestPass from './components/GuestPass';
import RevealPage from './components/RevealPage';
import ProgressBar from './components/shared/ProgressBar';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.Landing);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    excitement: '',
    menu: [],
    gift: '',
  });

  const nextStep = useCallback(() => {
    setStep((prevStep) => prevStep + 1);
  }, []);

  const updateFormData = useCallback((data: Partial<FormData>) => {
    setFormData((prevData) => ({ ...prevData, ...data }));
  }, []);
  
  const reset = useCallback(() => {
    setFormData({ name: '', excitement: '', menu: [], gift: '' });
    setStep(Step.Landing);
  }, []);

  const renderStep = () => {
    switch (step) {
      case Step.Landing:
        return <LandingPage onNext={nextStep} />;
      case Step.Name:
        return <NameStep formData={formData} onNext={nextStep} updateFormData={updateFormData} />;
      case Step.Excitement:
        return <ExcitementStep formData={formData} onNext={nextStep} updateFormData={updateFormData} />;
      case Step.Menu:
        return <MenuStep formData={formData} onNext={nextStep} updateFormData={updateFormData} />;
      case Step.Gift:
        return <GiftStep formData={formData} onNext={nextStep} updateFormData={updateFormData} />;
      case Step.Prank:
        return <PrankPage onNext={nextStep} />;
      case Step.GuestPass:
        return <GuestPass formData={formData} onNext={nextStep} />;
      case Step.Reveal:
        return <RevealPage name={formData.name} onReset={reset} />;
      default:
        return <LandingPage onNext={nextStep} />;
    }
  };

  const isFormStep = step > Step.Landing && step < Step.Prank;
  const totalFormSteps = Step.Gift - Step.Name;
  const currentFormStep = step - Step.Name;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 via-purple-500 to-yellow-400 flex flex-col items-center justify-center p-4 overflow-hidden">
      {isFormStep && <ProgressBar currentStep={currentFormStep} totalSteps={totalFormSteps} />}
      {renderStep()}
    </div>
  );
};

export default App;