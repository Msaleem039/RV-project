import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
// Types for reusable components
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    touched?: boolean;
    labelColor?: string;
    labelClassName?: string;
    icon?: React.ReactNode;
}
const Input = ({ label, labelColor = 'text-white', icon = null, ...props }: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = props.type === 'password';
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className={`text-sm mb-1 font-medium ${labelColor} ${props.labelClassName}`}>{label}</label>}
      <div className="relative w-full">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center">{icon}</span>
        )}
        <input
          {...props}
          type={isPasswordType ? (showPassword ? 'text' : 'password') : props.type}
          className={`w-full text-[0.8125rem] bg-transparent border border-gray-100 rounded-lg ${icon ? 'pl-10' : 'px-4'} py-3 text-white placeholder-white/50 focus:outline-none focus:border-primary-500 placeholder:text-sm ${props.className}`}
        />
        {isPasswordType && (
          <button
            type="button"
            tabIndex={-1}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center text-gray-400 hover:text-primary-500"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
               <Eye className="w-5 h-5" />
            ) : (
            
              <EyeOff className="w-5 h-5" />
            )}
          </button>
        )}
      </div>
      {props.error && props.touched && <div className="text-xs text-red-500 mt-1">{props.error}</div>}
    </div>
  )
}

export default Input

 