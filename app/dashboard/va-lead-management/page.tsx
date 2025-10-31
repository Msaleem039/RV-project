'use client';
import ActionDeleteIcon from '@/assets/custom-icons/ActionDeleteIcon';
import ActionEditIcon from '@/assets/custom-icons/ActionEditIcon';
import ActionViewIcon from '@/assets/custom-icons/ActionViewIcon';
import DatePickerIcon from '@/assets/custom-icons/dashboard/DatePickerIcon';
import PendingIcon from '@/assets/custom-icons/dashboard/PendingIcon';
import Rejectedicon from '@/assets/custom-icons/dashboard/Rejectedicon';
import TimeIcon from '@/assets/custom-icons/dashboard/TimeIcon';
import WalletIcon from '@/assets/custom-icons/dashboard/WalletIcon';
import ActionPopup, { ActionItem } from '@/components/core/ActionPopup';
import CustomTable from '@/components/core/CustomTable';
import StatusBadge from '@/components/core/StatusBadge';
import MainHeader from '@/components/dashboard/MainHeader';
import { Calendar, DollarSign, MoreHorizontalIcon, Phone, PlusIcon, Tag, User } from 'lucide-react';
import React from 'react'
import { usePathname } from 'next/navigation';
// import SearchIcon from '@/assets/custom-icons/SearchIcon';
import FilterIcon from '@/assets/custom-icons/dashboard/FilterIcon';
import SearchIcon from '@/assets/custom-icons/dashboard/SearchIcon';
import { CallActionIcon, DollarIcon, PendingSignatureIcon, PhoneIcon, SignThisMonthIcon, TotalAgreementsIcon } from '@/assets/icons/icons';
// import Modal from '@/components/core/Modal';
import CreateAgreementForm from '@/components/dashboard/CreateAgreementForm';
import BulkActionIcon from '@/assets/custom-icons/dashboard/BulkActionIcon';
import EmailIcon from '@/assets/custom-icons/dashboard/EmailIcon';
import AvailableLeadCard from '@/components/dashboard/AvailableLeadCard';


interface LeadRow {
  agreementId: string;
  mail: string;
  rvDetail: string;
  price: string;
  expires: string;
  status: string;
  year: string;
}

const columns = [
  {
    name: 'Lead ID',
    selector: (row: LeadRow) => row.agreementId,
    grow: 1,
    minWidth: '120px',
    cell: (row: LeadRow) => <span>{row.agreementId}</span>,
  },
  {
    name: 'Mail',
    selector: (row: LeadRow) => row.mail,
    grow: 2,
    minWidth: '100px',
    cell: (row: LeadRow) => <span>{row.mail}</span>,
  },
  {
    name: 'RV Detail',
    selector: (row: LeadRow) => row.rvDetail,
    grow: 2,
    minWidth: '200px',
    cell: (row: LeadRow) => (
      <span>
        {row.rvDetail}{' '}
        <span className='text-primary-500'>({row.year})</span>
      </span>
    ),
  },

  {
    name: 'Price',
    selector: (row: LeadRow) => row.price,
    grow: 1,
    minWidth: '120px',
    cell: (row: LeadRow) => <span className="text-success-100 font-medium">{row.price}</span>,
  },
  {
    name: 'Last Contact',
    selector: (row: LeadRow) => row.expires,
    grow: 1,
    minWidth: '120px',
    cell: (row: LeadRow) => <span>{row.expires}</span>,
  },
  {
    name: 'Status',
    selector: (row: LeadRow) => row.status,
    grow: 1,
    minWidth: '120px',
    cell: (row: LeadRow) => (
      <StatusBadge color={row.status}>
        {row.status}
      </StatusBadge>
    ),
  },
];

const data: LeadRow[] = [
  {
    agreementId: 'AGR001',
    mail: 'john.smith@email.com',
    rvDetail: 'Class A Motorhome ',
    year: '2020',
    price: '$85,000',
    expires: '23-Nov-24',
    status: 'new',
  },
  {
    agreementId: 'AGR002',
    mail: 'sarah.j@email.com',
    rvDetail: 'Travel Trailer ',
    year: '2020',
    price: '$75,000',
    expires: '23-Nov-24',
    status: 'scheduled',
  },
  {
    agreementId: 'AGR003',
    mail: 'mike.davis@email.com',
    rvDetail: 'Fifth Wheel ',
    year: '2020',
    price: '$60,000',
    expires: '23-Nov-24',
    status: 'rejected',
  },
  {
    agreementId: 'AGR004',
    mail: 'john.smith@email.com',
    rvDetail: 'Class C Motorhome ',
    year: '2020',
    price: '$55,000',
    expires: '23-Nov-24',
    status: 'inchat',
  },
  {
    agreementId: 'AGR005',
    mail: 'john.smith@email.com',
    rvDetail: 'Travel Trailer ',
    year: '2020',
    price: '$64,000',
    expires: '23-Nov-24',
    status: 'complete',
  },
  {
    agreementId: 'AGR006',
    mail: 'john.smith@email.com',
    rvDetail: 'Class A Motorhome ',
    year: '2020',
    price: '$85,000',
    expires: '23-Nov-24',
    status: 'inchat',
  },
];

const availableLeads = [
  {
    name: 'Amy Clark',
    rvId: 'RV006',
    price: '$75,000',
    type: 'Class A Motorhome',
    submissionDate: '2024-12-18',
  },
  {
    name: 'David Wilson',
    rvId: 'RV006',
    price: '$75,000',
    type: 'Class A Motorhome',
    submissionDate: '2024-12-18',
  },
];

const Page = () => {
  // const [modalOpen, setModalOpen] = React.useState(false);

  const actions: ActionItem[] = [
    {
      label: "View",
      icon: <ActionViewIcon />,
      onClick: () => console.log("View clicked"),
    },
    {
      label: "Call",
      icon: <CallActionIcon />,
      onClick: () => console.log("Edit clicked"),
    },
    {
      label: "Delete",
      icon: <ActionDeleteIcon />,
      onClick: () => console.log("Delete clicked"),
    },
  ];

  const columnsWithActions = [
    ...columns,
    {
      name: "Actions",
      cell: () => <ActionPopup actions={actions} />,
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      center: true,
    },
  ];
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-6   ">

      <div className="flex justify-between items-center mb-2">
        <MainHeader title="Leads"
        //  buttonText="Create Agreement"
        // icon={<PlusIcon />} 
        // onButtonClick={() => setModalOpen(true)}

        />
        {/* <h1 className="text-xl font-semibold text-[#23272E]">Overview</h1> */}
        <div className="flex gap-3">
          <button className='bg-white text-primary-500 border border-primary-500 px-4 py-3 rounded-md flex items-center gap-2'>
            <PhoneIcon />
            <span className='text-xs font-semibold'>Bulk Calls</span>
          </button>
          <button className='bg-primary-500 hover:bg-primary-500/80 text-white px-4 py-3.5 rounded-md flex items-center gap-2'>
            <BulkActionIcon />
            <span className='text-xs font-semibold'>Send Updates</span>
          </button>
        </div>
      </div>

      {/* Available Leads */}
      <div className="bg-white rounded-2xl p-6">
        <MainHeader title="Available Leads"
        //  buttonText="Create Agreement"
        // icon={<PlusIcon />} 
        // onButtonClick={() => setModalOpen(true)}

        />
        <div className="flex flex-col sm:flex-row gap-6 mt-6">
          {availableLeads.map((lead, index) => (
            <AvailableLeadCard
              key={index}
              name={lead.name}
              rvId={lead.rvId}
              price={lead.price}
              type={lead.type}
              submissionDate={lead.submissionDate}
              onClaim={() => console.log(`Claimed by ${lead.name}`)}
            />
          ))}
        </div>
      </div>
      <CustomTable
        title='My Assigned Leads'
        rightComponent={
          pathname === '/dashboard/va-lead-management' && (
            <div className="flex items-center bg-white border border-gray-400 rounded-lg px-4 py-1.5 min-w-[150px] max-w-[350px] shadow-sm mr-8">
              <SearchIcon />
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 bg-transparent outline-none text-gray-600 placeholder:text-gray-300 text-sm px-2"
              />
              <button className="ml-2 p-1 rounded-full hover:bg-gray-100 transition">
                <FilterIcon />
              </button>
            </div>
          )
        }
        columns={columnsWithActions}
        data={data}
        currentPage={1}
        totalPages={1}
        onPageChange={() => { }}
    
      />
      {/* <Modal open={modalOpen} onClose={() => setModalOpen(false)} size='md'>
                <CreateAgreementForm onCancel={() => setModalOpen(false)} onSubmit={() => setModalOpen(false)} />
            </Modal> */}
    </div>
  )
}

export default Page







