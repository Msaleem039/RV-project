'use client';
import React from 'react'
import ClockIcon from '@/assets/custom-icons/dashboard/ClockIcon';
import HomeIcon from '@/assets/custom-icons/dashboard/HomeIcon';
import FluentIcon from '@/assets/custom-icons/dashboard/FluentIcon';
import MaterialIcon from '@/assets/custom-icons/dashboard/MaterialIcon';
import DocuIcon from '@/assets/custom-icons/dashboard/DocuIcon';
import AppointmentIcon from '@/assets/custom-icons/dashboard/AppointmentIcon';
import LogoutIcon from '@/assets/custom-icons/dashboard/LogoutIcon';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import LogoIcon from '@/assets/custom-icons/dashboard/LogoIcon';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAction } from '@/store/slices/authSlice';
import { SplitApiSettings } from '@/services/SplitApiSetting';
import AgreementIcon from '@/assets/custom-icons/dashboard/AgreementIcon';
import { CommunicationIcon } from '@/assets/icons/icons';
import NewCommunicationIcon from '@/assets/custom-icons/dashboard/NewCommunicationIcon';

export type SidebarProps = {
  isOpen?: boolean;
  onClose?: () => void;
};

const allNavItems = [
  { label: 'Overview', icon: <HomeIcon />, href: '/dashboard', roles: ['admin', 'superadmin'] },
  { label: 'Team Management', icon: <FluentIcon />, href: '/dashboard/team-management', roles: ['admin', 'superadmin'] },
  { label: 'Lead Management', icon: <MaterialIcon />, href: '/dashboard/lead-management', roles: ['admin', 'superadmin', 'va'] },
  { label: 'Documents', icon: <DocuIcon />, href: '/dashboard/documents-overview', roles: ['admin', 'superadmin', 'va'] },
  { label: 'Slot Management', icon: <ClockIcon />, href: '/dashboard/slot-management', roles: ['admin', 'superadmin'] },
  { label: 'Appointments', icon: <AppointmentIcon />, href: '/dashboard/appointments', roles: ['admin', 'superadmin', 'va'] },
  { label: 'Track Application', icon: <HomeIcon />, href: '/dashboard/track-application', roles: ['va'] },
  { label: 'Profile Setting', icon: <MaterialIcon />, href: '/dashboard/profile-settings', roles: ['va'] },
  { label: 'Communication', icon: <NewCommunicationIcon />, href: '/dashboard/communication', roles: ['va'] },
  // Add other items here with their allowed roles if needed
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state: any) => state.auth);
console.log("user for testing",user)
  // Filter nav items based on user role
  const navItems = React.useMemo(() => {
    if (!user || !user.role) return [];
    return allNavItems.filter(item => item.roles.includes(user.role));
  }, [user]);

  const handleLogout = () => {
    dispatch(SplitApiSettings.util.resetApiState());
    dispatch(logoutAction());
    router.push('/auth/login');
  };

  return (
    <>
      {/* Backdrop for mobile */}
      <div
        className={`fixed inset-0 z-[999998] bg-black/40 transition-opacity lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <aside
        className={`bg-white m-4 text-gray-800 h-[calc(100vh-2rem)] w-[220px] rounded-xl shadow-lg shadow-primary-150 flex flex-col justify-between py-6 px-3 top-0 left-0 transition-transform duration-300 z-[999999] ${
          isOpen ? 'fixed translate-x-0' : 'fixed -translate-x-[110%]'
        } lg:static lg:translate-x-0 lg:flex`}
        style={{ overflow: 'hidden', maxHeight: 'calc(100vh - 2rem)' }}
      >
        {/* Logo - fixed at the top */}
        <div className="flex items-center gap-2 mb-10 px-2 shrink-0">
          <LogoIcon />
          <span className="text-dark-500 text-xl font-bold tracking-wide">Logoipsm</span>
        </div>
        {/* Navigation - scrollable */}
        <div className="flex flex-col gap-2 overflow-y-auto flex-grow sidebar-scrollable">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                
                <Link href={item.href} key={item.label}>
                  <button
                    className={`w-full flex items-center gap-3 px-2 py-3 rounded-lg transition-colors text-left font-medium text-sm ${
                      isActive
                        ? 'bg-primary-500 text-white'
                        : 'hover:text-white hover:bg-primary-500 text-gray-200'
                    }`}
                  >
                    <span className="w-5 h-5 flex items-center justify-center">{item.icon}</span>
                    {item.label}
                  </button>
                </Link>
              );
            })}
          </nav>
          {/* Logout button - now scrolls with nav */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-3 rounded-lg text-primary-500 hover:bg-primary-500 hover:text-white xl:mt-80"
          >
            <LogoutIcon />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;