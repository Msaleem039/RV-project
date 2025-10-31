import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export const selectStyles = {
  control: (base: any, state: any) => ({
      ...base,
      backgroundColor: 'transparent',
      borderColor: state.isFocused ? '#FFB347' : '#444',
      color: '#fff',
      boxShadow: 'none',
      marginTop: '6px',
      minHeight: '44px',
      fontSize: '14px',
      '&:hover': { borderColor: '#FFB347' },
  }),
  singleValue: (base: any) => ({ ...base, color: '#fff' }),
  menu: (base: any) => ({ ...base, backgroundColor: '#232323', color: '#fff' ,fontSize: '12px', }),
  option: (base: any, state: any) => ({
      ...base,
      backgroundColor: state.isSelected 
          ? '#FFB347' 
          : state.isFocused 
          ? '#FFB347' 
          : '#232323',
      color: state.isSelected || state.isFocused ? '#232323' : '#fff',
      cursor: 'pointer',
      '&:active': {
          backgroundColor: '#FFB347',
          color: '#232323',
      },
  }),
  input: (base: any) => ({ ...base, color: '#fff',  }),
  placeholder: (base: any) => ({ ...base, color: '#aaa' }),
  dropdownIndicator: (base: any, state: any) => ({
      ...base,
      color: state.isFocused ? '#FFB347' : '#fff',
      '&:hover': { color: '#FFB347' },
  }),
  indicatorSeparator: (base: any) => ({ ...base, backgroundColor: '#444' }),
};
export const selectStylesLight = {
  control: (base: any, state: any) => ({
    ...base,
    backgroundColor: 'transparent',
    borderColor: state.isFocused ? '#FFB347' : '#E1E1E1',
    color: '#222',
    boxShadow: 'none',
    marginTop: '6px',
    minHeight: '44px',
    fontSize: '14px',
    borderRadius: '8px',
    '&:hover': { borderColor: '#FFB347' },
  }),
  singleValue: (base: any) => ({ ...base, color: '#222' }),
  menu: (base: any) => ({ ...base, backgroundColor: '#fff', color: '#222',  fontSize: '14px', }),
  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isSelected ? '#FFB347' : '#fff',
    color: state.isSelected ? '#fff' : '#222',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: '#FFE6B0', // lighter highlight for hover only
      color: '#222',
    },
    '&:active': {
      backgroundColor: '#FFB347',
      color: '#fff',
    },
  }),
  input: (base: any) => ({ ...base, color: '#222' }),
  placeholder: (base: any) => ({ ...base, color: '#888' }),
  dropdownIndicator: (base: any, state: any) => ({
    ...base,
    color: state.isFocused ? '#FFB347' : '#222',
    '&:hover': { color: '#FFB347' },
  }),
  indicatorSeparator: (base: any) => ({ ...base, backgroundColor: '#ccc' }),
};