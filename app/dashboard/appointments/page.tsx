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
import { useCancelAppointmentMutation, useDeleteAppointmentMutation, useGetAllAppointmentsQuery, useGetAppointmentsStatsQuery, useGetAppointmentByIdQuery, useSetLeadStatusMutation } from '@/services/Api';
import { format } from 'date-fns';
import { CalendarIcon, MoreHorizontalIcon } from 'lucide-react';
import React, { useState } from 'react'
import { usePathname } from 'next/navigation';
// import SearchIcon from '@/assets/custom-icons/SearchIcon';
import FilterIcon from '@/assets/custom-icons/dashboard/FilterIcon';
import SearchIcon from '@/assets/custom-icons/dashboard/SearchIcon';
import BulkActionIcon from '@/assets/custom-icons/dashboard/BulkActionIcon';
import { PrimaryCalendarIcon } from '@/assets/icons/icons';
import Modal from '@/components/core/Modal';
import AppointmentDetailModal from '@/components/dashboard/AppointmentDetailModal';
import DeleteAlertModal from '@/components/core/DeleteAlertModal';
import { toast } from 'sonner';
import DateRangePicker from '@/components/core/DateRangePicker';
import { startOfMonth } from 'date-fns';
import { endOfMonth } from 'date-fns';
import { skipToken } from '@reduxjs/toolkit/query';
import CancelAppointmentModal from '@/components/core/CancelAppointmentModal';
import { quickRanges } from '@/lib/helper';
import LeadDetailModal from '@/components/dashboard/LeadDetailModal';


interface AppointmentRow {
    appointmentId: string;
    customerEmail: string;
    rvModel: string;
    checklist: string;
    dateTime: string;
    time: string;
    status: string;
    slotId: string;
    lead?: {
        _id: string;
        contact?: {
            name: string;
        };
        model: string;
    };
}

const columns = [
    {
        name: 'Appointment ID',
        selector: (row: AppointmentRow) => row.lead?._id,
        grow: 1,
        minWidth: '200px',
        cell: (row: AppointmentRow) => <span >{row.lead?._id || '--'}</span>,
    },
    {
        name: 'Customer',
        selector: (row: AppointmentRow) => row.lead?.contact?.name || '--',
        grow: 2,
        minWidth: '200px',
        cell: (row: AppointmentRow) => <span >{row.lead?.contact?.name || '--'}</span>,
    },
    {
        name: 'RV Model',
        selector: (row: AppointmentRow) => row.lead?.model || '--',
        grow: 1,
        minWidth: '200px',
        cell: (row: AppointmentRow) => <span >{row.lead?.model || '--'}</span>,
    },
    {
        name: 'Checklist',
        selector: (row: AppointmentRow) => row.checklist,
        grow: 1,
        minWidth: '150px',
        cell: (row: AppointmentRow) => <span >{row.checklist || '--'}</span>,
    },
    {
        name: 'Date & Time',
        selector: (row: AppointmentRow) => row.dateTime,
        grow: 1,
        minWidth: '200px',
        cell: (row: AppointmentRow) => {
            const match = row.dateTime?.match(/\(([^-]+)- ([^)]+)\)/);
            return (
                <span  >
                    {format(new Date(row.dateTime), 'dd-MMM-yy')} <span className="text-xs text-orange-300 ml-1">({match?.[1]?.trim()})</span>
                </span>
            )
        },
    },
    {
        name: 'Status',
        selector: (row: AppointmentRow) => row.status,
        grow: 1,
        minWidth: '150px',
        cell: (row: AppointmentRow) => (
            <StatusBadge color={row.status}>
                {row.status}
            </StatusBadge>
        ),
    },

];



const Page = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [modalOpen, setModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [appointmentToDelete, setAppointmentToDelete] = useState<string | null>(null);
    const today = new Date();
    const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([
        startOfMonth(today),
        endOfMonth(today)
    ]);
    const [startDate, endDate] = dateRange;
    const [cancelModalOpen, setCancelModalOpen] = useState(false);
    const [appointmentToCancel, setAppointmentToCancel] = useState<AppointmentRow | null>(null);
    const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);
    const [leadDetailModalOpen, setLeadDetailModalOpen] = useState(false);
    const { data: appointmentDetail, isLoading: isLoadingDetail } = useGetAppointmentByIdQuery(selectedAppointmentId!, { skip: !selectedAppointmentId });
    const [setLeadStatus, { isLoading: isSettingStatus }] = useSetLeadStatusMutation();

    const [searchQuery, setSearchQuery] = useState('');

    // const { data: appointmentsStats, isLoading: isLoadingAppointmentsStats } = useGetAppointmentsStatsQuery({});
    const { data: allAppointments, isLoading: isLoadingAllAppointments, refetch: refetchAllAppointments, isFetching } = useGetAllAppointmentsQuery(startDate && endDate ? {
        startDate: format(startDate, 'yyyy-MM-dd'),
        endDate: format(endDate, 'yyyy-MM-dd'),
        page: currentPage,
        limit: 10,
        search: searchQuery,
    } : skipToken);
    const [deleteAppointment, { isLoading: isDeletingAppointment }] = useDeleteAppointmentMutation();
    const [cancelAppointment, { isLoading: isCancellingAppointment }] = useCancelAppointmentMutation();
    // console.log({ appointmentToCancel });
    // console.log( allAppointments);



    const getActionsForRow = (row: AppointmentRow): ActionItem[] => [
        {
            label: "View",
            icon: <ActionViewIcon />,
            onClick: () => {
                setSelectedAppointmentId(row.slotId);
                setLeadDetailModalOpen(true);
            },
        },
        // {
        //     label: "Edit",
        //     icon: <ActionEditIcon />,
        //     onClick: () => console.log("Edit clicked"),
        // },
        {
            label: "Cancel",
            icon: <ActionDeleteIcon />,
            onClick: () => handleCancelClick(row),
        },
        // {
        //     label: "Delete",
        //     icon: <ActionDeleteIcon />,
        //     onClick: () => handleDeleteClick(row.appointmentId),
        // },
    ];

    const columnsWithActions = [
        ...columns,
        {
            name: "Actions",
            cell: (row: AppointmentRow) => <ActionPopup actions={getActionsForRow(row)} />,
            ignoreRowClick: true,
            allowOverflow: true,
            button: true,
            center: true,
        },
    ];

    const summaryCards = [
        {
            icon: <PendingIcon />, // Today's Appointments icon
            value: allAppointments?.data?.stats?.totalAppointments || 0,
            label: `Today's Appointments`,
            percent: '55%',
        },
        {
            icon: <WalletIcon />, // Confirmed icon
            value: allAppointments?.data?.stats?.confirmed || 0,
            label: 'Confirmed',
            percent: '55%',
        },
        {
            icon: <TimeIcon />, // Pending icon
            value: allAppointments?.data?.stats?.pending || 0,
            label: 'Pending',
            percent: '55%',
        },
        {
            icon: <Rejectedicon />, // No Shows icon
            value: allAppointments?.data?.stats?.noShows || 0,
            label: 'No Shows',
            percent: '55%',
        },
    ];
    const pathname = usePathname();

    const handleDeleteClick = (appointmentId: string) => {
        setAppointmentToDelete(appointmentId);
        setDeleteModalOpen(true);
    };

    const handleDeleteAppointment = async () => {
        if (!appointmentToDelete) return;
        try {
            await deleteAppointment(appointmentToDelete).unwrap().then((res: any) => {
                toast.success(res?.data?.message || 'Appointment deleted successfully');
                setDeleteModalOpen(false);
                setAppointmentToDelete(null);
                refetchAllAppointments();
            }).catch((err: any) => {
                toast.error(err?.data?.message || 'Failed to delete appointment');
            });

        } catch (err: any) {
            toast.error(err?.data?.message || 'Failed to delete appointment');
            setDeleteModalOpen(false);
            setAppointmentToDelete(null);
        }
    };

    const handleCancelClick = (row: AppointmentRow) => {
        setAppointmentToCancel(row);
        setCancelModalOpen(true);
    };

    const handleCancelAppointment = async (reason: string, sendApology: boolean) => {
        try {
            await cancelAppointment({ slotId: appointmentToCancel?.slotId }).unwrap().then((res: any) => {
                toast.success(res?.data?.message || 'Appointment cancelled successfully');
                setCancelModalOpen(false);
                setAppointmentToCancel(null);
                refetchAllAppointments();
            }).catch((err: any) => {
                toast.error(err?.data?.message || 'Failed to cancel appointment');
            });
        } catch (err: any) {
            toast.error(err?.data?.message || 'Failed to cancel appointment');
        }
    };

    // Review Action handler for appointments
    
    const handleSubmitReview = async (values: any) => {
        if (!appointmentDetail?.data) return;
        // console.log('appointmentDetail.data:', appointmentDetail.data);
        if (!appointmentDetail.data.lead) {
            toast.error('No lead found for this appointment.');
            return;
        }
        if (!appointmentDetail.data.lead._id) {
            toast.error('Lead found, but no _id present.');
            return;
        }
        setLeadStatus({
            id: appointmentDetail.data.lead._id,
            data: {
                status: values.reviewDecision === 'approved' ? 'verified' : 'rejected',
                adminMessage: values.reviewComment,
            },
        })
        .unwrap()
        .then((res: any) => {
            toast.success(res.message || 'Appointment review updated successfully');
            setLeadDetailModalOpen(false);
            setSelectedAppointmentId(null);
            refetchAllAppointments();
        })
        .catch((err: any) => {
            toast.error(err.data?.message || 'Something went wrong');
        });
    };

    return (
        <div className="flex flex-col gap-6   ">
            {/* <MainHeader title="Overview" buttonText="Calendar View" icon={<DatePickerIcon />} /> */}
            {/* <MainHeader
                title="Appointment Management"
                buttonText="Schedule Appointment"
                icon={<BulkActionIcon />}
                onButtonClick={() => setModalOpen(true)}
                secondaryIcon={<PrimaryCalendarIcon />}
            /> */}
            <div className='flex justify-between items-center'>
                <h1 className="text-[1.4rem] font-medium">Appointment Management</h1>
                <DateRangePicker
                    startDate={startDate}
                    endDate={endDate}
                    onChange={setDateRange}
                    quickRanges={quickRanges}
                    calendarIcon={<CalendarIcon size={16} color="#F0A837" />}
                    buttonLabel="Select date range"
                    buttonClassName=""
                    displayFormat={(start, end) =>
                        start && end
                            ? `${start.toLocaleDateString()} - ${end.toLocaleDateString()}`
                            : 'Select date range'
                    }
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ">
                {summaryCards.map((card, idx) => (
                    <SummaryCard
                        key={idx}
                        icon={card.icon}
                        value={card.value}
                        label={card.label}
                        percent={card.percent}
                        loading={isFetching}
                    />
                ))}
            </div>
            <CustomTable
                title='All Appointments'
                columns={columnsWithActions}
                data={allAppointments?.data?.appointments || []}
                currentPage={allAppointments?.data?.currentPage || 1}
                totalPages={allAppointments?.data?.totalPages || 1}
                onPageChange={(page: any) => {
                    setCurrentPage(page);
                }}
                isLoading={isFetching}
                rightComponent={
                    pathname === '/dashboard/appointments' && (
                        <div className="flex items-center bg-white border border-gray-400 rounded-lg px-4 py-1.5 min-w-[150px] max-w-[350px] shadow-sm mr-8">
                            <SearchIcon />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="flex-1 bg-transparent outline-none text-gray-600 placeholder:text-gray-300 text-sm px-2"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                            />
                            <button className="ml-2 p-1 rounded-full hover:bg-gray-100 transition">
                                <FilterIcon />
                            </button>
                        </div>
                    )
                }
            />
            {/* <Modal open={modalOpen} onClose={() => setModalOpen(false)} size="lg"> */}
                {/* Removed AppointmentDetailModal, replaced with LeadDetailModal for View */}
            {/* </Modal> */}
            <LeadDetailModal
                modalOpen={leadDetailModalOpen}
                setModalOpen={(open) => {
                  setLeadDetailModalOpen(open);
                  if (!open) setSelectedAppointmentId(null);
                }}
                data={appointmentDetail?.data}
                loading={isLoadingDetail || isSettingStatus}
                onHandleSubmit={handleSubmitReview}
            />
            <CancelAppointmentModal
                open={cancelModalOpen}
                onClose={() => { setCancelModalOpen(false); setAppointmentToCancel(null); }}
                onSubmit={handleCancelAppointment}
                loading={isCancellingAppointment}
                client={appointmentToCancel?.customerEmail || ''}
                date={appointmentToCancel?.dateTime ? format(new Date(appointmentToCancel.dateTime), 'yyyy-MM-dd') : ''}
                time={appointmentToCancel?.dateTime ? format(new Date(appointmentToCancel.dateTime), 'hh:mm a') : ''}
                slotId={appointmentToCancel?.appointmentId || ''}
            />
            <DeleteAlertModal
                deleteModalOpen={deleteModalOpen}
                setDeleteModalOpen={setDeleteModalOpen}
                handleDeleteLead={handleDeleteAppointment}
                loading={isDeletingAppointment}
                title="Delete Appointment"
                description="Are you sure you want to delete this appointment? This action cannot be undone."
                buttonText="Delete"
            />
        </div>
    )
}

export default Page