import HomeIcon from '@/assets/custom-icons/dashboard/HomeIcon';
import FluentIcon from '@/assets/custom-icons/dashboard/FluentIcon';
import MaterialIcon from '@/assets/custom-icons/dashboard/MaterialIcon';
import DocuIcon from '@/assets/custom-icons/dashboard/DocuIcon';
import ClockIcon from '@/assets/custom-icons/dashboard/ClockIcon';
import AppointmentIcon from '@/assets/custom-icons/dashboard/AppointmentIcon';
import AgreementIcon from '@/assets/custom-icons/dashboard/AgreementIcon';
import NewCommunicationIcon from '@/assets/custom-icons/dashboard/NewCommunicationIcon';
import { ReactNode } from 'react';

export type NavItem = {
  label: string;
  icon: () => ReactNode;
  href: string;
};

export const navItems: NavItem[] = [
  { label: 'Overview', icon: () => <HomeIcon />, href: '/dashboard' },
  { label: 'Team Management', icon: () => <FluentIcon />, href: '/dashboard/team-management' },
  { label: 'Lead Management', icon: () => <MaterialIcon />, href: '/dashboard/lead-management' },
  { label: 'Documents', icon: () => <DocuIcon />, href: '/dashboard/documents-overview' },
  { label: 'Slot Management', icon: () => <ClockIcon />, href: '/dashboard/slot-management' },
  { label: 'Appointments', icon: () => <AppointmentIcon />, href: '/dashboard/appointments' },
  { label: 'Va-Lead', icon: () => <MaterialIcon />, href: '/dashboard/va-lead-management' },
  { label: 'Track Application', icon: () => <HomeIcon />, href: '/dashboard/track-application' },
  { label: 'Profile Setting', icon: () => <MaterialIcon />, href: '/dashboard/profile-settings' },
  { label: 'Communication', icon: () => <NewCommunicationIcon />, href: '/dashboard/communication' },
]; 