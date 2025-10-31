import React from 'react'
 import profile from '@/assets/images/placeholder.webp'
import FilterIcon from '@/assets/custom-icons/dashboard/FilterIcon';
import SearchIcon from '@/assets/custom-icons/dashboard/SearchIcon';
import DropdownIcon from '@/assets/custom-icons/DropdownIcon';
import { usePathname } from 'next/navigation';
import { MenuIcon } from 'lucide-react';
import { useSelector } from 'react-redux';
export type NavbarProps = {
  onMenuClick?: () => void;
};

const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const pathname = usePathname();
  const rawTitle = pathname.split('/').pop() || '';
  const title = rawTitle
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  const {user} = useSelector((state: any) => state.auth);
  console.log({user});
  return (
    <header className="w-full flex items-center justify-between px-4 py-4 bg-primary-900 border-b border-black/5">
      {/* Title - hidden on md and below */}
      <button
        className=" flex items-center md:hidden justify-center mr-3 text-gray-700 focus:outline-none"
        onClick={onMenuClick}
        aria-label="Open sidebar"
      >
        <MenuIcon size={24} />
      </button>
      <h1 className=" text-xl font-medium text-gray-300 hidden md:block">{title}</h1>

    

      {/* Profile Picker - always visible */}
      <div className="flex items-center gap-3">
          {/* Search Bar - hidden on md and below */}
      <div className="flex-1   justify-center hidden md:flex">
        {/* <div className="flex items-center bg-white border border-gray-400 rounded-full px-4 py-2 max-w-[350px]   shadow-sm">
       
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 bg-transparent outline-none text-gray-600 placeholder:text-gray-200 text-sm px-2"
          />
          <button className="ml-2 p-1 rounded-full hover:bg-gray-100 transition">
          <SearchIcon />
          </button>
        </div> */}
      </div>
        <div className="flex items-center gap-2 mr-4">
          <img src={profile.src} alt="User Avatar" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow" />
          <span className="text-gray-300 font-normal text-sm">{user?.name}</span>
          {/* <DropdownIcon color='#050F24' /> */}
        </div>
      </div>
    </header>
  )
}

export default Navbar