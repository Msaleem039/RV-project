'use client';
import ActionDeleteIcon from '@/assets/custom-icons/ActionDeleteIcon';
import ActionEditIcon from '@/assets/custom-icons/ActionEditIcon';
import ActionPopup, { ActionItem } from '@/components/core/ActionPopup';
import MainHeader from '@/components/dashboard/MainHeader';
import SummaryCard from '@/components/dashboard/SummaryCard';
import { CalendarIcon, PlusIcon } from 'lucide-react';
import React, { useRef, useState, useEffect } from 'react'
import Modal from '@/components/core/Modal';
import CreateSlotForm from '@/components/dashboard/CreateSlotForm';
import PendingIcon from '@/assets/custom-icons/dashboard/PendingIcon';
import WalletIcon from '@/assets/custom-icons/dashboard/WalletIcon';
import Rejectedicon from '@/assets/custom-icons/dashboard/Rejectedicon';
import TimeIcon from '@/assets/custom-icons/dashboard/TimeIcon';
import { useDeleteSlotMutation, useGetAllAvailableSlotsQuery, useGetSlotsStatsQuery } from '@/services/Api';
import DatePicker from 'react-datepicker';
import { differenceInMinutes, format, parse, startOfMonth, endOfMonth, isBefore, startOfDay, addDays, subDays } from 'date-fns';
import StatusBadge from '@/components/core/StatusBadge';
import SlotCardSkeleton from '@/components/skeleton/SlotCardSkeleton';
import DeleteAlertModal from '@/components/core/DeleteAlertModal';
import { toast } from 'sonner';
import TablePagination from '@/components/core/TablePagination';
import { skipToken } from '@reduxjs/toolkit/query';
import DateRangePicker from '@/components/core/DateRangePicker';
import { quickRanges } from '@/lib/helper';



interface SlotDetailCardProps {
  id?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  duration?: string;
  bookedBy?: string;
  isBooked?: boolean;
  statusColor?: string;
  count?: number;
}

const SlotDetailCard: React.FC<SlotDetailCardProps & { onDelete: (slotId?: string) => void, actionsOverride?: ActionItem[],  }> = ({
  id,
  date,
  startTime,
  endTime,
  bookedBy,
  isBooked,
  duration,
  onDelete,
  actionsOverride,
}) => {

  const actions: ActionItem[] = actionsOverride || [
    {
      label: "Edit",
      icon: <ActionEditIcon />,
      onClick: () => console.log("Edit clicked"),
    },
    {
      label: "Delete",
      icon: <ActionDeleteIcon />,
      onClick: () => onDelete(id),
    },
  ];

  const status = isBooked ? 'Booked' : 'Available';
  const safeDate = date || '';
  const safeStartTime = startTime || '';
  const safeEndTime = endTime || '';
  const parsedDate = parse(safeDate, 'dd/MM/yyyy', new Date());
  const formattedDate = format(parsedDate, 'yyyy-MM-dd');
  const isPastDate = isBefore(startOfDay(parsedDate), startOfDay(new Date()));
  
  const baseDate = new Date();
  const start = parse(safeStartTime, 'HH:mm', baseDate);
  const end = parse(safeEndTime, 'HH:mm', baseDate);

  // Handle next-day edge case if needed
  let durationMinutes = differenceInMinutes(end, start);
  if (durationMinutes < 0) {
    // Assume endTime is on the next day
    const endNextDay = new Date(end.getTime() + 24 * 60 * 60 * 1000);
    durationMinutes = differenceInMinutes(endNextDay, start);
  }

  // Convert to hours and minutes
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  return (
    <div className="bg-[#D4D4D41A] rounded-xl shadow p-6 pt-4 relative   border-t-4 border-primary-500 w-full"  >
      <div className="flex justify-between items-center mb-4">
        <span className="font-semibold text-sm text-gray-300">SLOT</span>
        {!isPastDate && <ActionPopup actions={actions} />}
      </div>
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex justify-between ">
          <span className="text-black/50 text-xs">Date</span>
          <span className="text-gray-300 font-medium text-[0.8125rem]">{formattedDate || '--'}</span>
        </div>
        <div className="flex justify-between ">
          <span className="text-black/50 text-xs">Time</span>
          <span className="text-gray-300 font-medium text-[0.8125rem]">{startTime} </span>
        </div>
        <div className="flex justify-between ">
          <span className="text-black/50 text-xs">Duration</span>
          <span className="text-gray-300 font-medium text-[0.8125rem]">{durationMinutes || '--'} min</span>
        </div>

        <div className="flex justify-between ">
          <span className="text-black/50 text-xs">Booked By</span>
          <span className="text-gray-300 font-medium text-[0.8125rem]">{bookedBy || '--'}</span>
        </div>
        <div className="flex justify-between  items-center mt-1">
          <span className="text-black/50 text-xs">Status</span>
          <StatusBadge color={status?.toLowerCase() || 'pending'}>{status?.toLowerCase() || 'pending'}</StatusBadge>
        </div>
      </div>
    </div>
  )
};



const Page = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editSlotData, setEditSlotData] = useState<any>(null);
  const calendarBtnRef = useRef<HTMLButtonElement>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([
    startOfMonth(today),
    endOfMonth(today)
  ]);
  const [startDate, endDate] = dateRange;
  const [currentPage, setCurrentPage] = useState(1);
  const { data: slotsStats, isLoading: isLoadingSlotsStats } = useGetSlotsStatsQuery({});
  const [deleteSlot, { isLoading: isLoadingDeleteSlot }] = useDeleteSlotMutation();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [slotToDelete, setSlotToDelete] = useState<string | undefined>(undefined);

  const { data: slotsData, isLoading: isLoadingSlots, refetch, isFetching: isFetchingSlots } = useGetAllAvailableSlotsQuery(
    startDate && endDate ? {
      startDate: format(startDate, 'yyyy-MM-dd'),
      endDate: format(endDate, 'yyyy-MM-dd'),
      page: currentPage,
      limit: 9
    } : skipToken
  );
  console.log({ slotsData, slotsStats });

  // Close popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
        setShowDatePicker(false);
      }
    }
    if (showDatePicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDatePicker]);

  const handleDeleteSlot = async () => {
    if (!slotToDelete) return;
    try {
      await deleteSlot(slotToDelete).unwrap().then((res) => {
        toast.success(res.message || '');
        refetch();
        setDeleteModalOpen(false);
        setSlotToDelete(undefined);
      }).catch((err) => {
        toast.error(err.data.message || 'Something went wrong');
      });;

    } catch (err) {

      setDeleteModalOpen(false);
      setSlotToDelete(undefined);
    }
  };

  const handleEditSlot = (slot: any) => {
    setEditSlotData(slot);
    setModalOpen(true);
  };

  const summaryCards = [
    {
      icon: <PendingIcon />,
      value: slotsData?.data?.total || 0,
      label: 'Total Slots',
      percent: '55%',
    },
    {
      icon: <WalletIcon />,
      value: slotsData?.data?.totalAvailable || 0,
      label: 'Available',
      percent: '55%',
    },
    {
      icon: <Rejectedicon />,
      value: slotsData?.data?.totalBooked || 0,
      label: 'Fully Booked',
      percent: '55%',
    },
    {
      icon: <TimeIcon />,
      value: slotsStats?.data?.utilization || 0,
      label: 'Utilization',
      percent: '55%',
    },
  ];

  const handleRefetch = () => {
    refetch();
  }

  return (
    <div className="flex flex-col gap-6   ">
      <MainHeader title="Overview" buttonText="Create New Slot" icon={<PlusIcon size={16} />} onButtonClick={() => setModalOpen(true)} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => (
          <SummaryCard
            key={idx}
            icon={card.icon}
            value={card.value}
            label={card.label}
            percent={card.percent}
            loading={isLoadingSlotsStats}
          />
        ))}
      </div>
      <div className="p-4 bg-white rounded-xl shadow-md">
        <div className='w-full flex justify-between items-center mb-6'>
          <h2 className="text-xl font-medium text-gray-300  ">Time Slots</h2>
          <div className="flex-1 flex justify-end relative">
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
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6 ">
          {isFetchingSlots ? (
            Array.from({ length: 6 }).map((_, idx) => <SlotCardSkeleton key={idx} />)
          ) : slotsData?.data?.slots?.length === 0 ? (
            <div className="col-span-full text-center text-gray-300 py-8">
              No slots available right now
            </div>
          ) : (
            slotsData?.data?.slots?.map((slot: any, idx: number) => {
              // Parse the slot date and compare with today
              const slotDate = parse(slot.date, 'dd/MM/yyyy', new Date());
              const isPastDate = isBefore(startOfDay(slotDate), startOfDay(new Date()));

              return (
                <SlotDetailCard
                  key={idx}
                  {...slot}
                  onDelete={(slotId) => {
                    setSlotToDelete(slotId);
                    setDeleteModalOpen(true);
                  }}
                  actionsOverride={isPastDate ? [] : [
                    // {
                    //   label: "Edit",
                    //   icon: <ActionEditIcon />,
                    //   onClick: () => handleEditSlot(slot),
                    // },
                    {
                      label: "Delete",
                      icon: <ActionDeleteIcon />,
                      onClick: () => {
                        setSlotToDelete(slot.id);
                        setDeleteModalOpen(true);
                      },
                    },
                  ]}
                  count={idx}
                />
              );
            })
          )}
        </div>
        {  !isLoadingSlots && (
          <TablePagination 
            currentPage={currentPage} 
            totalPages={slotsData?.data?.totalPages} 
            onPageChange={(page: number) => {
              setCurrentPage(page);
            }} 
          />
        )}
      </div>
      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setEditSlotData(null); }} size="sm">
        <CreateSlotForm
          onCancel={() => { setModalOpen(false); setEditSlotData(null); }}
          refectData={handleRefetch}
        // initialData={editSlotData}
        // isEdit={!!editSlotData}
        // onSubmitSuccess={() => setEditSlotData(null)}
        />
      </Modal>
      <DeleteAlertModal
        deleteModalOpen={deleteModalOpen}
        setDeleteModalOpen={setDeleteModalOpen}
        handleDeleteLead={handleDeleteSlot}
        loading={isLoadingDeleteSlot}
        title="Delete Slot"
        description="Are you sure you want to delete this slot? This action cannot be undone."
      />
    </div>
  )
}

export default Page