import { createContext, useContext, useState, ReactNode } from 'react';

interface FormContextType {
  isOpen: boolean;
  openForm: (preselectedService?: string) => void;
  closeForm: () => void;
  preselectedService?: string;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

export function FormProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>();

  const openForm = (service?: string) => {
    setPreselectedService(service);
    setIsOpen(true);
  };

  const closeForm = () => {
    setIsOpen(false);
    setTimeout(() => setPreselectedService(undefined), 300);
  };

  return (
    <FormContext.Provider value={{ isOpen, openForm, closeForm, preselectedService }}>
      {children}
    </FormContext.Provider>
  );
}

export function useForm() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within FormProvider');
  }
  return context;
}
