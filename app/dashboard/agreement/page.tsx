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
import SummaryCard from '@/components/dashboard/SummaryCard';
import { MoreHorizontalIcon, PlusIcon } from 'lucide-react';
import React from 'react'
import { usePathname } from 'next/navigation';
// import SearchIcon from '@/assets/custom-icons/SearchIcon';
import FilterIcon from '@/assets/custom-icons/dashboard/FilterIcon';
import SearchIcon from '@/assets/custom-icons/dashboard/SearchIcon';
import { DollarIcon, PendingSignatureIcon, SignThisMonthIcon, TotalAgreementsIcon } from '@/assets/icons/icons';
// import Modal from '@/components/core/Modal';
import CreateAgreementForm from '@/components/dashboard/CreateAgreementForm';


const summaryCards = [
    {
        icon: <TotalAgreementsIcon />, // Today's Appointments icon
        value: '18',
        label: `Total Agreements`,
        percent: '55%',
    },
    {
        icon: <PendingSignatureIcon />, // Confirmed icon
        value: '5',
        label: 'Pending Signature',
        percent: '55%',
    },
    {
        icon: <SignThisMonthIcon />, // Pending icon
        value: '8',
        label: 'Signed This Month',
        percent: '55%',
    },
    {
        icon: <DollarIcon />, // No Shows icon
        value: '$1.2M',
        label: 'Total Value',
        percent: '55%',
    },
];

interface AgreementRow {
    agreementId: string;
    rvId: string;
    rvDetail: string;
    type: string;
    price: string;
    expires: string;
    status: string;
  }

  const columns = [
    {
      name: 'Agreement ID',
      selector: (row: AgreementRow) => row.agreementId,
      grow: 1,
      minWidth: '120px',
      cell: (row: AgreementRow) => <span>{row.agreementId}</span>,
    },
    {
      name: 'RV ID',
      selector: (row: AgreementRow) => row.rvId,
      grow: 1,
      minWidth: '100px',
      cell: (row: AgreementRow) => <span>{row.rvId}</span>,
    },
    {
      name: 'RV Detail',
      selector: (row: AgreementRow) => row.rvDetail,
      grow: 2,
      minWidth: '200px',
      cell: (row: AgreementRow) => <span>{row.rvDetail}</span>,
    },
    {
      name: 'Type',
      selector: (row: AgreementRow) => row.type,
      grow: 1,
      minWidth: '120px',
      cell: (row: AgreementRow) => <span>{row.type}</span>,
    },
    {
      name: 'Price',
      selector: (row: AgreementRow) => row.price,
      grow: 1,
      minWidth: '120px',
      cell: (row: AgreementRow) => <span className="text-success-100 font-medium">{row.price}</span>,
    },
    {
      name: 'Expires',
      selector: (row: AgreementRow) => row.expires,
      grow: 1,
      minWidth: '120px',
      cell: (row: AgreementRow) => <span>{row.expires}</span>,
    },
    {
      name: 'Status',
      selector: (row: AgreementRow) => row.status,
      grow: 1,
      minWidth: '120px',
      cell: (row: AgreementRow) => (
        <StatusBadge color={row.status}>
          {row.status}
        </StatusBadge>
      ),
    },
  ]; 

const data: AgreementRow[] = [
    {
      agreementId: 'AGR001',
      rvId: 'RV001',
      rvDetail: 'Class A Motorhome (2020)',
      type: 'Purchase',
      price: '$85,000',
      expires: '23-Nov-24',
      status: 'pending',
    },
    {
      agreementId: 'AGR002',
      rvId: 'RV002',
      rvDetail: 'Travel Trailer (2020)',
      type: 'Consignment',
      price: '$75,000',
      expires: '23-Nov-24',
      status: 'signed',
    },
    {
      agreementId: 'AGR003',
      rvId: 'RV003',
      rvDetail: 'Fifth Wheel (2023)',
      type: 'Purchase',
      price: '$60,000',
      expires: '23-Nov-24',
      status: 'expired',
    },
    {
      agreementId: 'AGR004',
      rvId: 'RV004',
      rvDetail: 'Class C Motorhome (2020)',
      type: 'Trade-In',
      price: '$55,000',
      expires: '23-Nov-24',
      status: 'pending',
    },
    {
      agreementId: 'AGR005',
      rvId: 'RV005',
      rvDetail: 'Travel Trailer (2020)',
      type: 'Purchase',
      price: '$64,000',
      expires: '23-Nov-24',
      status: 'signed',
    },
    {
      agreementId: 'AGR006',
      rvId: 'RV006',
      rvDetail: 'Class A Motorhome (2020)',
      type: 'Purchase',
      price: '$85,000',
      expires: '23-Nov-24',
      status: 'complete',
    },
    {
      agreementId: 'AGR007',
      rvId: 'RV007',
      rvDetail: 'Fifth Wheel (2023)',
      type: 'Trade-In',
      price: '$95,000',
      expires: '23-Nov-24',
      status: 'expired',
    },
    {
      agreementId: 'AGR008',
      rvId: 'RV008',
      rvDetail: 'service_history.pdf (2020 - 376)',
      type: 'Consignment',
      price: '$85,000',
      expires: '23-Nov-24',
      status: 'signed',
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
            label: "Edit",
            icon: <ActionEditIcon />,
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
            <MainHeader title="Agreement Management" buttonText="Create Agreement" icon={<PlusIcon />} 
                // onButtonClick={() => setModalOpen(true)}

            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ">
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
            <CustomTable
                title='Agreement'
                columns={columnsWithActions}
                data={data}
                currentPage={1}
                totalPages={10}
                onPageChange={() => { }}
                rightComponent={
                    pathname === '/dashboard/agreement' && (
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
            />
               {/* <Modal open={modalOpen} onClose={() => setModalOpen(false)} size='md'>
                <CreateAgreementForm onCancel={() => setModalOpen(false)} onSubmit={() => setModalOpen(false)} />
            </Modal> */}
        </div>
    )
}

export default Page