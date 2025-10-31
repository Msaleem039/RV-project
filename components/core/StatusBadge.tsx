import { scheduler } from 'node:timers/promises';
import React from 'react';

interface StatusBadgeProps {
  children: React.ReactNode;
  color?: 'pending' | 'approved' | 'doc' | 'noShow' | string;
  className?: string;
  icon?: React.ReactNode;
  theme?: 'light' | 'dark';
}

const colorMap: Record<string, string> = {
  pending: 'bg-warning/10 text-warning',
  Pending: 'bg-warning/10 text-warning',
  approved: 'bg-success/10 text-success',
  Approved: 'bg-success/10 text-success',
  doc: 'bg-error/10 text-error',
  noShow: 'bg-error/10 text-error',
  rejected: 'bg-error/10 text-error',
  Rejected: 'bg-error/10 text-error',
  verified: 'bg-success/10 text-success',
  active: 'bg-success/10 text-success',
  deactive: 'bg-error/10 text-error',
  confirmed: 'bg-success/10 text-success',
  signed: 'bg-success/10 text-success',
  expired:'bg-error/10 text-error',
  complete: 'bg-success/10 text-success',
  new: 'bg-primary-500/10 text-primary-500',
   
  scheduled: 'bg-success/10 text-success',
  inchat: 'bg-primary-500/10 text-primary-500',
  booked: 'bg-gray-200/10 text-gray-200',
  available: 'bg-success/10 text-success',
  full: 'bg-error/10 text-error',
  'Doc Required':  'bg-error/10 text-error'

};

const StatusBadge = ({ children, color = 'pending', className = '', icon }: StatusBadgeProps) => {
  return (
    <span
      className={`inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs font-normal capitalize ${colorMap[color] || color} ${className}`}
      style={{ minWidth: 110, justifyContent: 'center' }}
    >
      {children}
      {icon && <span className="ml-2">{icon}</span>}
    </span>
  );
};

export default StatusBadge;