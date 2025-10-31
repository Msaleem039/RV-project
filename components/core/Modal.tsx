import { X } from "lucide-react";
import React, { ReactNode, useEffect } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
}

const Modal: React.FC<ModalProps> = ({ open, onClose, children, size = 'md', theme = 'light' }) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  // const sizeClass = {
  //   sm: 'w-full max-w-[600px] min-w-[300px]',
  //   md: 'w-full max-w-[800px] min-w-[400px]',
  //   lg: 'w-full max-w-[1000px] min-w-[500px]',
  // }[size];
  const sizeClass = {
    xs: 'w-full max-w-[400px] min-w-[200px] max-h-[90vh] overflow-y-auto',
    sm: 'w-full max-w-[600px] min-w-[300px] max-h-[90vh] overflow-y-auto',
    md: 'w-full max-w-[80%] lg:max-w-[800px] min-w-[400px] max-h-[90vh] overflow-y-auto',
    lg: 'w-full max-w-[1000px] min-w-[500px] max-h-[90vh] overflow-y-auto',
  }[size];
  

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-black bg-opacity-30">
      <div className={`${theme === 'light' ? 'bg-white' : 'bg-black'} rounded-2xl shadow-xl p-8 min-w-[250px] ${sizeClass} relative`}>
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl font-medium"
          onClick={onClose}
          aria-label="Close modal"
        >
         <X />
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal; 