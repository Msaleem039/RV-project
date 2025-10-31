'use client';
import React from 'react';
import RecentActivity from '@/components/va-dashboard/RecentActivity';
import TopPerformers from '@/components/va-dashboard/TopPerformers';
import MonthlyGoals from '@/components/va-dashboard/MonthlyGoals';
import { ActiveConversationIcon, DollarIcon, PendingSignatureIcon, RvProcessIcon, TotalLeadIcon, TotalMembersIcon, VaAppointmentIcon } from '@/assets/icons/icons';
import SummaryCard from '@/components/dashboard/SummaryCard';
const summaryCards = [
    {
      icon: <DollarIcon />,
      value: '$847,250',
      label: 'Total Revenue',
      percent: '55%',
    },
    {
      icon: <TotalLeadIcon />,
      value: '47',
      label: 'Active Leads',
      percent: '55%',
    },
    {
      icon: <VaAppointmentIcon />,
      value: '23',
      label: 'Appointments',
      percent: '55%',
    },
    {
      icon: <PendingSignatureIcon />,
      value: '68%',
      label: 'Conversion Rate ',
      percent: '55%',
    },
  ];

const Overview = () => {
  return (
    <div className="flex flex-col gap-6 min-h-screen p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
      {/* Recent Activity (full width) */}
      <RecentActivity />
      {/* Bottom grid: Top Performers & Monthly Goals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TopPerformers />
        <MonthlyGoals />
      </div>
    </div>
  );
};

export default Overview;