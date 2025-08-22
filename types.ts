
export enum Step {
  Landing,
  Name,
  Excitement,
  Menu,
  Gift,
  Prank,
  GuestPass,
  Reveal,
}

export interface FormData {
  name: string;
  excitement: string;
  menu: string[];
  gift: string;
}

export interface StepProps {
    formData: FormData;
    onNext: () => void;
    updateFormData: (data: Partial<FormData>) => void;
}