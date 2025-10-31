'use client';
import Navbar from '@/components/dashboard/Navbar';
import Sidebar from '@/components/dashboard/Sidebar';
import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { useSelector } from 'react-redux';
import { selectCurrentToken } from '@/store/slices/authSlice';
import { useRouter } from 'next/navigation';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const token = useSelector(selectCurrentToken);
  const router = useRouter();

  useEffect(() => {
    const cookieToken = Cookies.get('token');
    if (!token && !cookieToken) {
      router.replace('/auth/login');
    } else {
      setIsVerified(true);
    }
  }, [token, router]);

  if (!isVerified) {
    return (
      <div className="flex items-center justify-center h-screen w-full bg-primary-900">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-primary-900 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          } lg:hidden`} // Hide overlay on lg screens and up
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar - Responsive behavior */}
      <div
        className={`fixed top-0 left-0 h-screen z-40 w-64 transform transition-all duration-300 ease-in-out bg-transparent ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } 
        lg:translate-x-0 lg:bg-transparent lg:relative lg:w-[236px]`}
      >
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-h-screen overflow-hidden">
        {/* Navbar - not fixed */}
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        {/* Main content is scrollable */}
        <main className="flex-1 p-4 pb-6 lg:pr-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;