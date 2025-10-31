'use client';
import React from 'react' 
import SummaryCard from '@/components/dashboard/SummaryCard';
import StatisticsCard from '@/components/dashboard/StatisticsCard';
import ProcessStatusCard from '@/components/dashboard/ProcessStatusCard';
import QuickActionsCard from '@/components/dashboard/QuickActionsCard';
import { TotalLeadIcon, ActiveConversationIcon, RvProcessIcon, TotalMembersIcon, ClockNewIcon, DocumentIcon, AppointmentIcon, ManageTimeIcon } from '@/assets/icons/icons';
import CustomTable from '@/components/core/CustomTable';
import StatusBadge from '@/components/core/StatusBadge';
import { MoreHorizontal } from 'lucide-react';
import ActionPopup, { ActionItem } from '@/components/core/ActionPopup';
import ActionViewIcon from '@/assets/custom-icons/ActionViewIcon';
import ActionEditIcon from '@/assets/custom-icons/ActionEditIcon';
import ActionDeleteIcon from '@/assets/custom-icons/ActionDeleteIcon';
import { useGetDashboardStatsQuery, useGetLeadsStatsQuery, useGetQuickActionsQuery, useGetRecentLeadsQuery } from '@/services/Api';
import { format } from 'date-fns';


const recentLeadsColumns = [
  {
    name: 'Name',
    selector: (row: any) => row.name,
    cell: (row: any) => (
      <div className="flex items-center gap-3 ">
        {/* <img src={row.avatar} alt={row.name} className="w-9 h-9 rounded-full object-cover border-2 border-white shadow" /> */}
        <span className="font-medium">{row?.name || '--'}</span>
      </div>
    ),
    sortable: true,
    // grow: 1,
    minWidth: '8rem',
  },
  {
    name: 'Rv Model',
    selector: (row: any) => row.rvModel,
    sortable: true,
    cell: (row: any) => <span className=" min-w-[9rem] font-normal">{row.rvModel}</span>,
    // grow: 2,
    minWidth: '10rem',
  },
  {
    name: 'Submitted',
    selector: (row: any) => row.submitted,
    sortable: true,
    cell: (row: any) => <span className='font-normal' >{ format(new Date(row.submitted), 'MMM d, yyyy')}</span>,
    minWidth: '8rem',
  },
  {
    name: 'Status',
    selector: (row: any) => row.status,
    cell: (row: any) => (
      <div className="flex items-center gap-2 min-w-[140px] font-normal">
        <StatusBadge color={row.status}>{row.status}</StatusBadge>
      </div>
    ),
    sortable: true,
    minWidth: '8rem',
  },
  // {
  //   name: '',
  //   cell: (row: any) => (
       
  //       <span className="ml-2 flex items-center justify-center w-6 h-6 rounded-full">
  //        <MoreHorizontal size={16}/>
  //       </span>
   
  //   ),
  //   ignoreRowClick: true,
  //   allowOverflow: true,
  //   button: true,
  //   minWidth: '8rem',
  // },
];

 



 
const statisticsYearly = [
  { name: '2018', value: 0 },
  { name: '2019', value: 0 },
  { name: '2020', value: 0 },
  { name: '2021', value: 0 },
  { name: '2022', value: 0 },
  { name: '2023', value: 0 },
  { name: '2024', value: 0 },
];

const dropdownOptions = [
  { label: 'Monthly', value: 'monthly' },
  { label: 'Yearly', value: 'yearly' },
];

const Dashboard = () => {
   const { data: dashboardStats, isLoading: isLoadingDashboardStats } = useGetDashboardStatsQuery({});
   const { data: leadsStats, isLoading: isLoadingLeadsStats } = useGetLeadsStatsQuery({});
   const { data: recentLeads, isLoading: isLoadingRecentLeads } = useGetRecentLeadsQuery({});
   const { data: quickActionsData, isLoading: isLoadingQuickActions } = useGetQuickActionsQuery({});
   console.log(dashboardStats, leadsStats, recentLeads, quickActionsData);
   const summaryCards = [
    {
      icon: <TotalLeadIcon />,
      value: dashboardStats?.data?.totalLeads?.count || 0,
      label: 'Total Lead',
      percent: '55%',
    },
    {
      icon: <ActiveConversationIcon />,
      value: dashboardStats?.data?.activeConversations?.count || 0,
      label: 'Active Conversation',
      percent: '55%',
    },
    {
      icon: <RvProcessIcon />,
      value: dashboardStats?.data?.rvInProcess?.count || 0,
      label: 'RV in process',
      percent: '55%',
    },
    {
      icon: <TotalMembersIcon />,
      value: dashboardStats?.data?.scheduledInspections?.count || 0,
      label: 'Scheduled Inspection ',
      percent: '55%',
    },
  ];

  const statisticsMonthly = leadsStats?.data?.map((item: any) => ({
    name: item.month,
    value: item.count,
  })) || [];

  const pieData = [
    { name: 'Total Leads', value: dashboardStats?.data?.totalLeads?.count || 0, color: '#FF8E29' },
    { name: 'Approved Leads', value: dashboardStats?.data?.approvedLeads?.count || 0, color: '#27D095' },
    { name: 'Pending Leads', value: dashboardStats?.data?.pendingLeads?.count || 0, color: '#67CADF' },
    { name: 'Rejected Leads', value: dashboardStats?.data?.rejectedLeads?.count || 0, color: '#F54F5F' },
  ];
  const quickActions = [
    {
      icon: <ClockNewIcon />,
      label: 'Pending Leads',
      sub: 'Review',
      count: quickActionsData?.data?.pendingLeads || 0,
    },
    {
      icon: <DocumentIcon />,
      label: 'Documents',
      sub: 'Review',
      count: quickActionsData?.data?.documents      || 0,
    },
    {
      icon: <AppointmentIcon />,
      label: "Today's Appointment",
      sub: 'Review',
      count: quickActionsData?.data?.todaysAppointments || 0,
    },
    {
      icon: <ManageTimeIcon />,
      label: 'Manage Time Slots',
      sub: 'See',
      count: quickActionsData?.data?.totalSlots || 0,
    },
  ];
  return (
    <div className="flex flex-col gap-4  ">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, idx) => (
          <SummaryCard
            key={idx}
            icon={card.icon}
            value={card.value}
            label={card.label}
            percent={card.percent}
            loading={isLoadingDashboardStats}
          />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-2">
          <StatisticsCard
            title="Statistics"
            monthlyData={statisticsMonthly}
            yearlyData={statisticsYearly}
            dropdownOptions={dropdownOptions}
          />
        </div>
      
          <ProcessStatusCard
            title="Total Leads"
            data={pieData}
            centerText={dashboardStats?.data?.totalLeads?.count || 0}
          />
     
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-2">
          <CustomTable
            title="Recent Leads"
            columns={recentLeadsColumns}
            data={recentLeads?.data?.slice(0,5) || []}
            currentPage={0}
            totalPages={0}
            onPageChange={() => {}}
            isLoading={isLoadingRecentLeads}
          />
        </div>
        <QuickActionsCard actions={quickActions} title="Quick Actions" />
      </div>
    </div>
  );
};

export default Dashboard