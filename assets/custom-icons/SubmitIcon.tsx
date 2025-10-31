import React from 'react'

interface SubmitIconProps {
  className?: string;
}

const SubmitIcon = ({ className }: SubmitIconProps) => {
  return (
    <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M8.04817 4.02986L15.1244 7.56799C18.2988 9.15519 18.2988 11.7509 15.1244 13.3381L8.04817 16.8763C3.28657 19.2571 1.3439 17.3061 3.7247 12.5528L4.4439 11.1227C4.62577 10.7589 4.62577 10.1555 4.4439 9.79173L3.7247 8.35333C1.3439 3.59999 3.29483 1.64906 8.04817 4.02986Z" stroke="#F0A837" strokeWidth="1.24" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4.68359 10.4531H9.14759" stroke="#F0A837" strokeWidth="1.24" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default SubmitIcon