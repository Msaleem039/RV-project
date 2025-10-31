'use client'

import React, { useState } from 'react';
import StatusBadge from '../core/StatusBadge';
import ClockIcon from '@/assets/custom-icons/dashboard/ClockIcon';
import AdminIcon from '@/assets/custom-icons/dashboard/AdminIcon';
import { ActiveConversationIcon, Chat1Icon } from '@/assets/icons/icons';
import SearchIcon from '@/assets/custom-icons/dashboard/SearchIcon';

import FilterIcon from '@/assets/custom-icons/dashboard/FilterIcon';

const conversations = [
  {
    id: 1,
    name: 'Sarah Johnson',
    // avatar: '/assets/images/profile.png',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    lastMessage: 'Thanks for the quick response! Wh...',
    time: '2 min ago',
    // status: 'Active',
    rv: 'RV001',
    active: true,
    unread: 2,
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    // avatar: '/assets/images/foto.png',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',

    lastMessage: 'Thanks for the quick response! Wh...',
    time: '1 hour ago',
    status: 'Active',
    rv: 'RV001',
    active: false,
    unread: 2,
  },
  {
    id: 3,
    name: 'Micheal Townley',
    // avatar: '/assets/images/profile-2.png',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',

    lastMessage: 'Thanks for the quick response! Wh...',
    time: '1 day ago',
    status: 'Active',
    rv: 'RV001',
    active: false,
    unread: 2,
  },
  {
    id: 4,
    name: 'Sarah Johnson',
    // avatar: '/assets/images/foto.png',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',

    lastMessage: 'Thanks for the quick response! Wh...',
    time: '1 hour ago',
    status: 'Active',
    rv: 'RV001',
    active: false,
    unread: 2,
  },
  {
    id: 5,
    name: 'Micheal Townley',
    // avatar: '/assets/images/profile-2.png',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',

    lastMessage: 'Thanks for the quick response! Wh...',
    time: '1 day ago',
    status: 'Active',
    rv: 'RV001',
    active: false,
    unread: 2,
  },
  // {
  //   id: 6,
  //   name: 'Micheal Townley',
  //   // avatar: '/assets/images/profile-2.png',
  //   avatar: 'https://randomuser.me/api/portraits/women/44.jpg',

  //   lastMessage: 'Thanks for the quick response! Wh...',
  //   time: '1 day ago',
  //   status: 'Scheduled',
  //   rv: 'RV001',
  //   active: true,
  //   unread: 2,
  // },
  // {
  //   id: 7,
  //   name: 'Sarah Johnson',
  //   // avatar: '/assets/images/foto.png',
  //   avatar: 'https://randomuser.me/api/portraits/women/44.jpg',

  //   lastMessage: 'Thanks for the quick response! Wh...',
  //   time: '1 hour ago',
  //   status: 'Waiting',
  //   rv: 'RV001',
  //   active: true,
  //   unread: 2,
  // },
];

const statusColor = {
  Active: 'active',
  Waiting: 'pending',
  Scheduled: 'scheduled',
};

const ConversationList = () => {
  const [search, setSearch] = useState('');
  const filtered = conversations.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="bg-white rounded-l-2xl max-h-full flex flex-col p-6 basis-[20%] border border-[#F3F3F3]">
      <div className="flex items-center gap-3 mb-6">
        <Chat1Icon />
        <span className="text-lg font-medium text-gray-300">Conversations</span>
      </div>
      <div className="flex items-center mb-4 bg-white border border-gray-400 rounded-lg px-4 py-1.5   min-w-[150px] max-w-[350px]   shadow-sm">
        {/* <SearchIcon /> */}
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 bg-transparent outline-none text-gray-300 placeholder:text-gray-200 text-sm px-2"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button className="ml-2 p-1 rounded-full hover:bg-gray-100 transition">
          <SearchIcon />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto pr-2">
        {filtered.map((c, i) => (
          <div
            key={c.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-2 cursor-pointer transition-all ${c.active ? 'bg-[#5B93FF0A]' : 'hover:bg-gray-50'} `}
          >
            <div className="relative w-10 h-10">
              <img
                src={c.avatar}
                alt={c.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow"
              />
              {c.unread > 0 && (
                <span className="absolute -top-1 -right-1 bg-error-100 text-white text-[0.625rem] font-normal rounded-full px-1.5 py-0.5">
                  {c.unread}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-6">
                <span className="font-medium text-gray-800 text-xs truncate">{c.name}</span>
                <span className="flex items-center gap-1 text-[10px] text-gray-200">
                  {/* <ClockIcon className="w-3 h-3 text-gray-400" />  */}
                  {c.time}
                </span>
              </div>

              <div className="text-[0.625rem] text-gray-200 truncate">{c.lastMessage}</div>
              <div className="flex flex-row gap-10 mt-3">
                <span className="text-[0.625rem] text-gray-200">{c.rv}</span>
                {/* <span className='text-[0.625rem] font-normal'>  */}
                {c.active && (
                  <span className="ml-10 px-4 py-1 rounded-full text-[0.625rem] font-normal bg-success/20 text-success">
                    Active
                  </span>
                )}
                {c.status === 'Active' && (
                  <span className="ml-10 px-4 py-1 rounded-full text-[0.625rem] font-normal bg-success/20 text-success">
                    Active
                  </span>
                )}
                {c.status === 'Scheduled' && (
                  <span className="ml-10 px-3 py-1 rounded-full text-[0.625rem] font-normal bg-error/20 text-error">
                    Scheduled
                  </span>
                )}
                {/* </span> */}

              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversationList; 