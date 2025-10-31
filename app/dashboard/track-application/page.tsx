'use client';
import ActionDeleteIcon from '@/assets/custom-icons/ActionDeleteIcon';
import ActionEditIcon from '@/assets/custom-icons/ActionEditIcon';
import ActionViewIcon from '@/assets/custom-icons/ActionViewIcon';
import ActionPopup, { ActionItem } from '@/components/core/ActionPopup';
import MainHeader from '@/components/dashboard/MainHeader';
import SummaryCard from '@/components/dashboard/SummaryCard';
import { MoreHorizontalIcon, PlusIcon } from 'lucide-react';
import React, { useState } from 'react'
import Modal from '@/components/core/Modal';
import CreateSlotForm from '@/components/dashboard/CreateSlotForm';
import PendingIcon from '@/assets/custom-icons/dashboard/PendingIcon';
import WalletIcon from '@/assets/custom-icons/dashboard/WalletIcon';
import Rejectedicon from '@/assets/custom-icons/dashboard/Rejectedicon';
import TimeIcon from '@/assets/custom-icons/dashboard/TimeIcon';
import SearchIcon from '@/assets/custom-icons/dashboard/SearchIcon';

import FilterIcon from '@/assets/custom-icons/dashboard/FilterIcon';
import { Track1Icon, Track2Icon, Track3Icon, TrackAppliedIcon, TrackDollarIcon, TrackLocationIcon, TrackShareIcon } from '@/assets/icons/icons';
import ReviewIcon from '@/assets/custom-icons/dashboard/ReviewIcon';

const summaryCards = [
    {
      icon: <Track1Icon />, 
      value: '5',
      label: 'Total Applications',
      percent: '55%',
    },
    {
      icon: <Track2Icon />,
      value: '2',
      label: 'Applied',
      percent: '55%',
    },
    {
      icon: <ReviewIcon />,
      value: '1',
      label: 'In Review',
      percent: '55%',
    },
    {
      icon: <Track3Icon />,
      value: '2',
      label: 'Rejected',
      percent: '55%',
    },
  ];


    const actions: ActionItem[] = [
        {
          label: "View",
          icon: <ActionViewIcon />,
          onClick: () => console.log("View clicked"),
        },
        {
          label: "Edit",
          icon: <ActionEditIcon />,
          onClick: () => console.log("Edit clicked"),
        },
        {
          label: "Delete",
          icon: <ActionDeleteIcon />,
          onClick: () => console.log("Delete clicked"),
        },
        {
          label: "Share",
          icon: <TrackShareIcon />,
          onClick: () => console.log("Delete clicked"),
        },
      ];


const applications = [
  {
    title: 'Senior Frontend Developer',
    company: 'Google',
    location: 'Mountain View, CA',
    salary: '$120,000 - $220,000',
    applied: '2024-01-23',
    status: 'Interview',
    statusColor: 'bg-success/20 text-success',
    note: 'Technical Interview Schedule for next week ',
  },
  {
    title: 'Full Stack Developer',
    company: 'Microsoft',
    location: 'Mountain View, CA',
    salary: '$90,000 - $150,000',
    applied: '2024-01-23',
    status: 'In Review',
    statusColor: 'bg-gray-300/20 text-gray-300/70',
    note: 'Application under review by Team.',
  },
  {
    title: 'React Developer',
    company: 'Meta',
    location: 'Mountain View, CA',
    salary: '$80,000 - $120,000',
    applied: '2024-01-23',
    status: 'Applied',
    statusColor: 'bg-primary-500/20 text-primary-500',
    note: 'Just Submitted Application',
  },
  {
    title: 'IOS Developer',
    company: 'Meta',
    location: 'Mountain View, CA',
    salary: '$90,000 - $140,000',
    applied: '2024-01-23',
    status: 'Rejected',
    statusColor: 'bg-error-100/20 text-error-100',
    note: 'Team Rejected the Application',
  },
];

const Page = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const handleCreateSlot = (values: any) => {
    console.log("Creating slot with values:", values);
    setModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 min-h-screen">
      <MainHeader title="Applications" buttonText="Add Application" icon={<PlusIcon size={16} />} onButtonClick={() => setModalOpen(true)} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => (
          <SummaryCard
            key={idx}
            icon={card.icon}
            value={card.value}
            label={card.label}
            percent={card.percent}
          />
        ))}
      </div>
      {/* Applications List */}
      <div className="bg-white min-h-screen rounded-2xl p-6 mt-2">
    <div className="text-xl font-medium text-gray-300 mb-10">Tracking ID Lookup</div>
    <div className="flex flex-col md:flex-row gap-6 mt-2 min-h-[45rem]">
        {/* Left: Tracking ID Input Card */}
        <div
  className="w-full md:w-3/5 bg-white rounded-2xl px-6 py-12 border-l-4 border-[#FFB547] self-start"
  style={{ boxShadow: "4px 4px 10px 0px #E1E1E1" }}
>
    <div>
      <div className="text-[0.875rem] font-semibold text-[#FFB547] mb-2 tracking-wide">TRACKING ID</div>
      <div className="text-[0.75rem] text-gray-200 mb-6 font-medium leading-relaxed">
        Add Client Provided Tracking Id To View Detail & Resend Him Admin Response.
      </div>
      <div className="text-[0.75rem] text-gray-300 font-medium mb-6">Tracking ID Input</div>
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Enter Tracking ID Here……"
          className="flex-1 border border-gray-400 rounded-lg px-4 py-3 placeholder:text-center  placeholder:text-gray-200/80 text-sm focus:outline-none focus:border-primary-500 shadow-sm"
        />
        <button className="bg-primary-500 hover:bg-[#ffb547d9] text-white font-semibold rounded-lg px-5 py-3 text-[0.75rem] shadow-sm">
          Search Tracking Id
        </button>
      </div>
    </div>
  </div>

  {/* Right: Client & Application Info Card */}
  <div className="flex-1 bg-[#D4D4D41A] rounded-2xl w-full md:w-1/3  p-6 border-l-4 border-primary-500 flex flex-col justify-between">
    {/* Client & Application Info */}
    <div>
    <div className="text-sm text-gray-300 font-semibold mb-5">CLIENT & APPLICATION INFO</div>

      <div className="flex items-center gap-4 mb-3">
<div className='bg-[#F0A8373B] w-10 h-10 rounded-xl flex items-center justify-center'>
<img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="Profile"
          className="w-[1.85rem] h-[1.85rem] rounded-full object-cover shadow"
        />
</div>
        <div>
          <div className="font-normal text-gray-300 text-[0.8125rem] leading-tight">John Smith</div>
          <div className="text-[0.75rem] text-primary-500 font-normal tracking-wider">TRK-2024-001</div>
        </div>
      </div>
      <div className="flex flex-col text-xs gap-6 text-[#00000080]">
        <div className="flex justify-between"><span className="font-normal">E-Mail</span><span className="font-medium text-[0.6875rem] text-gray-300">John@Email.Com</span></div>
        <div className="flex justify-between"><span className="font-normal">Phone</span><span className="font-medium text-[0.6875rem] text-gray-300">+1 (555) 123-4567</span></div>
        <div className="flex justify-between"><span className="font-normal">Submission Date</span><span className="font-medium text-[0.6875rem] text-gray-300">July 5, 2025</span></div>
        <div className="flex justify-between"><span className="font-normal">RV Type / Model</span><span className="font-medium text-[0.6875rem] text-gray-300">2022 Winnebago Class A</span></div>
      </div>
      <div className="border-b border-[#F1F1F1] mt-5 w-full" />

    </div>

    {/* Admin Status & Response */}
    <div>
      <div className="text-sm text-gray-300 font-semibold mb-5">ADMIN STATUS & RESPONSE</div>
      <div className="flex flex-col gap-5 text-sm text-[#00000080]">
        <div className="flex justify-between"><span className="text-[0.75rem]">Application Status</span><span className="font-medium text-gray-300 text-[0.6875rem]">John@Email.Com</span></div>
        <div className="flex justify-between items-start mt-5">
          <span className="text-[0.75rem]">Admin Response</span>
          <span className="italic text-gray-300 font-medium text-[0.6875rem] max-w-[13rem] text-right">
            “Your RV is Under Document Verification.”
          </span>
        </div>
        <div className="flex justify-between"><span className="text-[0.75rem]">Last Updated</span><span className="font-medium text-gray-300 text-[0.6875rem]">July 5, 2025</span></div>
      </div>
      <div className="border-b border-[#F1F1F1] mt-4 w-full" />

    </div>

    {/* Resend Response */}
    <div>
      <div className="text-sm text-gray-300 font-semibold mb-7">RESEND RESPONSE</div>
      <div className="text-xs text-[#00000080] mb-6">This will re-send the admin's response and current status to the client. No edits are allowed.</div>
      <div className="flex items-center gap-3">
        <button className="bg-primary-500 text-white font-semibold rounded-lg px-6 py-3 text-xs shadow-sm">Resend Response</button>
        {/* <div className="flex -space-x-2">
          <div className="w-8 h-8 rounded-full bg-[#EAEAEA] flex items-center justify-center text-gray-500 font-bold text-sm border-2 border-white">I</div>
          <div className="w-8 h-8 rounded-full bg-[#EAEAEA] flex items-center justify-center text-gray-500 font-bold text-sm border-2 border-white">M</div>
        </div> */}
      </div>
    </div>
  </div>

    </div>

</div>

    </div>
  )
}

export default Page