'use client';
import ActionDeleteIcon from '@/assets/custom-icons/ActionDeleteIcon';
import ActionEditIcon from '@/assets/custom-icons/ActionEditIcon';
import ActionViewIcon from '@/assets/custom-icons/ActionViewIcon';
import AdminIcon from '@/assets/custom-icons/dashboard/AdminIcon';
import BulkActionIcon from '@/assets/custom-icons/dashboard/BulkActionIcon';
import PendingIcon from '@/assets/custom-icons/dashboard/PendingIcon';
import PersonIcon from '@/assets/custom-icons/dashboard/PersonIcon';
import Rejectedicon from '@/assets/custom-icons/dashboard/Rejectedicon';
import ReviewIcon from '@/assets/custom-icons/dashboard/ReviewIcon';
import TimeIcon from '@/assets/custom-icons/dashboard/TimeIcon';
import VirtualIcon from '@/assets/custom-icons/dashboard/VirtualIcon';
import WalletIcon from '@/assets/custom-icons/dashboard/WalletIcon';
import SendMailIcon from '@/assets/custom-icons/SendMailIcon';
import ActionPopup, { ActionItem } from '@/components/core/ActionPopup';
import CustomTable from '@/components/core/CustomTable';
import StatusBadge from '@/components/core/StatusBadge';
import LeadDetailModal from '@/components/dashboard/LeadDetailModal';
import MainHeader from '@/components/dashboard/MainHeader';
import SummaryCard from '@/components/dashboard/SummaryCard';
import { useGetAllDocumentsQuery, useGetDocumentsStatsQuery, useSetLeadStatusMutation } from '@/services/Api';
import { format } from 'date-fns';
import { MoreHorizontalIcon, PlusIcon } from 'lucide-react';
import React, { useState } from 'react'
import { toast } from 'sonner';



interface DocumentRow {
    leadId: string;
    numOfDocuments: number;
    documents?: string;
    uploadDate: string;
    status: string;
    statusType: string;
}

const columns = [
    {
        name: 'Lead ID',
        selector: (row: DocumentRow) => row.leadId,
        grow: 2,
        minWidth: '9.375rem',
        cell: (row: DocumentRow) => <span >{row.leadId}</span>,
    },
    {
        name: 'No. Of Document',
        selector: (row: DocumentRow) => row.numOfDocuments,
        grow: 2,
        minWidth: '150px',
        cell: (row: DocumentRow) => <span className='text-center w-full' >{row.numOfDocuments}</span>,
    },
    {
        name: 'Document',
        selector: (row: any) => row.documents,
        grow: 1,
        minWidth: '18.75rem',
        cell: (row:any) => {
            // console.log(row.documents);
            const fileName = row.documents?.[0]?.url.split('-').pop();
            return (
            <span >
                {fileName || '--'}
            </span>
        )},
    },
    {
        name: 'Upload Date',
        selector: (row: DocumentRow) => row.uploadDate,
        grow: 2,
        minWidth: '150px',
        cell: (row: DocumentRow) => <span >{format(new Date(row.uploadDate), 'dd-MMM-yy')}</span>,
    },
    {
        name: 'Status',
        selector: (row: DocumentRow) => row.status,
        grow: 1,
        minWidth: '9.375rem',
        cell: (row: DocumentRow) => (
            <StatusBadge color={row.status}>
                {row.status}
            </StatusBadge>
        ),
    },

];

const Page = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [leadDetailModalOpen, setLeadDetailModalOpen] = useState(false);
    const [selectedLead, setSelectedLead] = useState<any>(null);

    // const { data: documentsStats, isLoading: isLoadingDocumentsStats } = useGetDocumentsStatsQuery({});
    const { data: allDocuments, isLoading: isLoadingAllDocuments , refetch} = useGetAllDocumentsQuery({page: currentPage, limit: 10});
  const [setLeadStatus, { isLoading: isSettingStatus, isSuccess }] = useSetLeadStatusMutation();

    // console.log( allDocuments);
    
    
    const columnsWithActions = [
        ...columns,
        {
            name: "Actions",
            cell: (row: any) => {
                const actions: ActionItem[] = [
                  {
                    label: "View",
                    icon: <ActionViewIcon />,
                    onClick: () => {
                      setSelectedLead(row);
                      console.log('Selected Lead:', row);
                      setLeadDetailModalOpen(true);
                    },
                  },
                  
                ];
                return <ActionPopup actions={actions} />;
              },
            ignoreRowClick: true,
            allowOverflow: true,
            button: true,
            center: true,
        },
    ];

    const summaryCards = [
        {
            icon: <TimeIcon />, // Avg Review Time icon
            value: allDocuments?.data?.stats?.totalDocuments || 0,
            label: 'Total Documents',
            percent: '55%',
        },
        {
            icon: <PendingIcon />, // Pending Review icon
            value: allDocuments?.data?.stats?.pending || 0,
            label: 'Pending Review',
            percent: '55%',
        },
        {
            icon: <WalletIcon />, // Approved Today icon
            value: allDocuments?.data?.stats?.approved || 0,
            label: 'Approved',
            percent: '55%',
        },
        {
            icon: <Rejectedicon />, // Rejected icon
            value: allDocuments?.data?.stats?.rejected || 0,
            label: 'Rejected',
            percent: '55%',
        },
      
    ];

    const handleSubmitReview = (values: any) => {
        if (!selectedLead) return;
        // console.log('Selected Lead in handleSubmitReview:', selectedLead);
        setLeadStatus({
          id: selectedLead._id || selectedLead.leadId,
          data: {
            status: values.reviewDecision === 'approved' ? 'verified' : 'rejected',
            adminMessage: values.reviewComment,
          },
        }).unwrap().then((res) => {
          toast.success(res.message || 'Lead review updated successfully');
          setLeadDetailModalOpen(false);
          refetch();
        }).catch((err) => {
          toast.error(err.data.message || 'Something went wrong');
        });
      }
    return (
        <>
        <div className="flex flex-col gap-6   ">
            <MainHeader title="Overview" 
            // buttonText="Bulk Actions"
             icon={<BulkActionIcon />} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {summaryCards.map((card, idx) => (
                    <SummaryCard
                        key={idx}
                        icon={card.icon}
                        value={card.value}
                        label={card.label}
                        percent={card.percent}
                        loading={isLoadingAllDocuments}
                    />
                ))}
            </div>
            <CustomTable
                title='Documents For Review'
                columns={columnsWithActions}
                data={allDocuments?.data?.leads || []}
                currentPage={allDocuments?.data?.currentPage || 1}
                totalPages={allDocuments?.data?.totalPages || 1}
                onPageChange={(page:any) => {
                    setCurrentPage(page);
                }}
                isLoading={isLoadingAllDocuments}
                onRowClicked={(row:any) => {
                    setSelectedLead(row);
                    setLeadDetailModalOpen(true);
                }}
            />
        </div>
        <LeadDetailModal modalOpen={leadDetailModalOpen} setModalOpen={setLeadDetailModalOpen} data={selectedLead} onHandleSubmit={handleSubmitReview} loading={isSettingStatus} isDocumentOverview={true}/>
        </>
    )
}

export default Page