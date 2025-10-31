'use client';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { CalendarIcon, Loader2, Mail, MapPin, Phone, } from 'lucide-react';
import TruckIcon from '@/assets/custom-icons/TruckIcon';
import MarkCheckIcon from '@/assets/custom-icons/MarkCheckIcon';
import { useCreateRvLeadScheduleMutation, useGetAllAvailableSlotsQuery, useGetLeadByIdQuery, useUpdateRvLeadScheduleMutation } from '@/services/Api';
import { useState, useRef, useEffect, useMemo } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { endOfMonth, format, parse, startOfMonth, isAfter, isEqual, isToday, isBefore, parse as parseDateFns, parseISO } from 'date-fns';
import { toast } from 'sonner';
import { useRouter, useSearchParams } from 'next/navigation';
import DateRangePicker from '@/components/core/DateRangePicker';
import { skipToken } from '@reduxjs/toolkit/query';
import TimeSlotSkeleton, { DateSkeleton } from '@/components/skeleton/TimeSlotSkeleton';

export default function ConsignDropoffForm() {
    const router = useRouter();

    const searchParams = useSearchParams();
    const leadId = searchParams.get('leadId');
    const edit = searchParams.get('edit');
    console.log({ edit });
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedQuickRange, setSelectedQuickRange] = useState<string | null>(null);

    const today = new Date();
    const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([
        startOfMonth(today),
        endOfMonth(today)
    ]);
    const [startDate, endDate] = dateRange;
    const calendarBtnRef = useRef<HTMLButtonElement>(null);
    const [createRvLeadSchedule, { isLoading }] = useCreateRvLeadScheduleMutation();
    const [updateRvLeadSchedule, { isLoading: isUpdating }] = useUpdateRvLeadScheduleMutation();
    const { data: leadData } = useGetLeadByIdQuery(leadId, { skip: !leadId });
    const leadDataDetails = leadData?.data;
    console.log({ leadDataDetails });
    // Formik setup
    const formik = useFormik({
        initialValues: {
            date: new Date(),
            time: '',
            endTime: '',
        },
        validationSchema: Yup.object({
            date: Yup.date().required('Date is required'),
            time: Yup.string().required('Time is required'),
        }),
        onSubmit: (values, { resetForm }) => {
            const data = {
                date: format(values.date, 'dd-MM-yyyy'),
                startTime: values.time,
                endTime: values.endTime,
                leadId: leadId || '',
            };
            if (edit) {
                updateRvLeadSchedule({ id: data.leadId || '', data })
                    .unwrap()
                    .then((res: any) => {
                        toast.success(res.message || 'Booking successful');
                    }).catch((err: any) => {
                        toast.error(err.data.message || 'Something went wrong');
                    });
                return;
            }
            createRvLeadSchedule({ id: data.leadId || '', data })
                .unwrap()
                .then((res) => {
                    toast.success(res.message || 'Booking successful');
                    resetForm();
                    // router.push(`/rv/consign-confirmation?leadId=${res?.data?.lead?._id}`);
                    router.push('/');

                })
                .catch((err) => {
                    toast.error(err.data.message || 'Something went wrong');
                });
        },
    });

    // Fetch slots for selected date
    const { data: availableSlots, isFetching: isFetchingAvailableSlots } = useGetAllAvailableSlotsQuery(startDate && endDate ? {
        startDate: format(startDate, 'yyyy-MM-dd'),
        endDate: format(endDate, 'yyyy-MM-dd'),
        page: currentPage,
        limit: 500
    } : skipToken

    );

    // State for selected date string (in 'dd/MM/yyyy' format)
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    // Get unique dates from slots (only today or future)
    const uniqueDates = useMemo<string[]>(() => {
        if (!availableSlots?.data?.slots) return [];
        const dates = availableSlots.data.slots.map((slot: any) => slot.date as string);
        // Filter out past dates
        const today = new Date();
        return (Array.from(new Set(dates)) as string[]).filter((dateStr: string) => {
            const parsed = parse(dateStr, 'dd/MM/yyyy', new Date());
            return isAfter(parsed, today) || isEqual(parsed, today) || isToday(parsed);
        });
    }, [availableSlots?.data?.slots]);

    // Default selectedDate to first available date
    useEffect(() => {
        if (uniqueDates.length > 0 && !selectedDate) {
            setSelectedDate(uniqueDates[0]);
        }
    }, [uniqueDates, selectedDate]);

    // Filter slots for the selected date (only future time slots for today)
    const slotsForSelectedDate = useMemo(() => {
        if (!availableSlots?.data?.slots || !selectedDate) return [];
        const today = new Date();
        return availableSlots.data.slots.filter((slot: any) => {
            if (slot.date !== selectedDate) return false;
            const slotDate = parse(slot.date, 'dd/MM/yyyy', new Date());
            if (isToday(slotDate)) {
                // For today, show all slots
                return true;
            }
            // For future dates, show all
            return isAfter(slotDate, today) || isEqual(slotDate, today) || isToday(slotDate);
        });
    }, [availableSlots?.data?.slots, selectedDate]);

    // Parse selectedDate for display
    const parsedSelectedDate = selectedDate ? parse(selectedDate, 'dd/MM/yyyy', new Date()) : null;
    const dayName = parsedSelectedDate ? format(parsedSelectedDate, 'EEEE') : '';
    const dayNumber = parsedSelectedDate ? format(parsedSelectedDate, 'd') : '';

    // Reusable components
    const InfoCard = () => (
        <div className="flex flex-col md:flex-row gap-4 bg-dark-400 rounded-lg p-6 mb-8">
            <div className="flex-1 flex items-start gap-3 text-white text-sm">
                <MapPin className="w-6 h-6 text-primary-500" />
                <div className='flex flex-col gap-2'>
                    <div className="font-medium text-sm">Name</div>
                    <div className="text-xs text-white/50">{leadDataDetails?.contact?.name || '--'}</div>
                </div>
            </div>
            <div className="flex-1 flex items-start gap-3 text-white text-sm">
                <Mail className="w-5 h-5 text-primary-500" />
                <div className='flex flex-col gap-2'>
                    <div className="font-medium text-sm">Email</div>
                    <div className="text-xs text-white/50">{leadDataDetails?.contact?.email || '--'}</div>
                </div>
            </div>
            <div className="flex-1 flex items-start gap-3 text-white text-sm">
                <Phone className="w-5 h-5 text-primary-500" />
                <div className='flex flex-col gap-2'>
                    <div className="font-medium text-sm">Phone</div>
                    <div className="text-xs text-white/50">{leadDataDetails?.contact?.phone || '--'}</div>
                </div>
            </div>

        </div>
    );

    const ChecklistItem = ({ children }: { children: React.ReactNode }) => (
        <div className="flex items-center gap-3 mb-2 text-white text-sm">
            <MarkCheckIcon />
            {children}
        </div>
    );

    console.log(formik.errors);

    // Quick ranges for single-day selection
    const quickRanges = [
        {
            label: 'Today',
            getRange: () => {
                const today = new Date();
                today.setHours(0, 0, 0, 0); // Reset time to start of day
                return [today, today] as [Date | null, Date | null];
            }
        },
        {
            label: 'Tomorrow',
            getRange: () => {
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                tomorrow.setHours(0, 0, 0, 0); // Reset time to start of day
                return [tomorrow, tomorrow] as [Date | null, Date | null];
            }
        },
        {
            label: 'This Month',
            getRange: () => {
                const today = new Date();
                return [startOfMonth(today), endOfMonth(today)] as [Date | null, Date | null];
            }
        },
    ];

    return (
        <form onSubmit={formik.handleSubmit} className="bg-black rounded-xl p-4 md:p-8 mt-6 ">
            <div className="text-primary-500 font-semibold text-xl mb-6 flex items-center gap-2 relative">
                <TruckIcon />
                Schedule your RV Drop-Off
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
                        selectedQuickRange={selectedQuickRange}
                        onQuickRangeSelect={setSelectedQuickRange}
                        minDate={new Date()}
                    />
                </div>
            </div>
            <InfoCard />
            {/* Date Display */}
            <div className="text-primary-500 font-semibold text-xl mb-2 flex items-center gap-2 mt-8">
                <TruckIcon />
                Selected Date
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
                {isFetchingAvailableSlots ? (
                    Array.from({ length: 6 }).map((_, idx) => <DateSkeleton key={idx} />)
                ) : uniqueDates.length === 0 ? (
                    <div className="col-span-full text-center text-gray-400 py-8">No dates available</div>
                ) : (
                    uniqueDates.map((dateStr: string) => {
                        const parsed = parse(dateStr, 'dd/MM/yyyy', new Date());
                        const isSelected = selectedDate === dateStr;
                        return (
                            <button
                                key={dateStr}
                                type="button"
                                className={`flex flex-col items-center justify-center p-6 rounded-lg font-medium text-base mb-2 border transition-all duration-200 ${isSelected ? 'bg-primary-500 text-black border-primary-500' : 'bg-dark-400 border-transparent hover:border-primary-500 text-white'}`}
                                onClick={() => {
                                    setSelectedDate(dateStr);
                                    formik.setFieldValue('time', '');
                                    formik.setFieldValue('endTime', '');
                                }}
                            >
                                <span className="text-base font-medium">{format(parsed, 'EEEE')}</span>
                                <span className="text-xs mt-1">{format(parsed, 'd')}</span>
                            </button>
                        );
                    })
                )}
            </div>
            {/* Time Selection */}
            <div className="text-primary-500 font-semibold text-xl mb-2 flex items-center gap-2 mt-8">
                <TruckIcon />
                Select Time
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 mb-8">
                {isFetchingAvailableSlots ? (
                    Array.from({ length: 8 }).map((_, idx) => <TimeSlotSkeleton key={idx} />)
                ) : slotsForSelectedDate.length === 0 ? (
                    <div className="col-span-full text-center text-gray-400 py-8">No slots available for this date</div>
                ) : (
                    slotsForSelectedDate.map((slot: any) => {
                        const slotDate = selectedDate ? parse(selectedDate, 'dd/MM/yyyy', new Date()) : new Date();
                        const [startHour, startMinute] = slot.startTime.split(':').map(Number);
                        const [endHour, endMinute] = slot.endTime.split(':').map(Number);
                        const start = new Date(slotDate);
                        start.setHours(startHour, startMinute, 0, 0);
                        const end = new Date(slotDate);
                        end.setHours(endHour, endMinute, 0, 0);
                        const isPast = isToday(slotDate) && start < new Date();
                        return (
                            <button
                                key={slot.id}
                                type="button"
                                disabled={slot.isBooked || isPast}
                                className={`flex flex-col items-center justify-center p-3 py-4 rounded-lg font-medium text-sm mb-2 border transition-all duration-200
                                ${formik.values.time === slot.startTime ? 'bg-primary-500 text-black border-primary-500' : 'bg-dark-400 border-transparent hover:border-primary-500 text-white'}
                                ${(slot.isBooked || isPast) ? 'opacity-50 cursor-not-allowed' : ''}
                            `}
                                onClick={() => {
                                    if (selectedDate) {
                                        formik.setFieldValue('date', parse(selectedDate, 'dd/MM/yyyy', new Date()));
                                    }
                                    formik.setFieldValue('time', slot.startTime);
                                    formik.setFieldValue('endTime', slot.endTime);
                                    formik.setFieldTouched('time', true, true);
                                }}
                            >
                                {`${format(start, 'hh:mm a')} - ${format(end, 'hh:mm a')}`}
                                {slot.isBooked && <span className="text-xs text-red-400 mt-1">Booked</span>}
                                {isPast && <span className="text-xs text-gray-400 mt-1">Past</span>}
                            </button>
                        );
                    })
                )}
            </div>
            {formik.errors.time && formik.touched.time && !!availableSlots?.data?.slots?.length && (
                <p className='text-red-500 mt-[-25px] mb-4 text-sm' >{formik.errors.time}</p>
            )}

            <div className="bg-dark-400 rounded-lg p-6 mb-8">
                <div className="text-primary-500 font-semibold mb-4 text-xl">Pre-Drop Checklist</div>
                <ChecklistItem>Clean RV interior and exterior</ChecklistItem>
                <ChecklistItem>Empty all tanks (fresh water, gray water, black water)</ChecklistItem>
                <ChecklistItem>Bring all keys, remotes, and manuals</ChecklistItem>
                <ChecklistItem>Remove all personal belongings</ChecklistItem>
            </div>
            {/* <div className="mb-8">
                <div className="bg-primary-500 text-black font-medium text-center rounded py-3 text-base">
                    {availableSlots?.data?.date && formik.values.time
                        ? `SCHEDULE FOR ${availableSlots.data.date.toUpperCase()} AT ${formik.values.time}`
                        : 'PLEASE SELECT DATE AND TIME'}
                </div>
            </div> */}
            <div className="flex justify-end mt-8">
                <button
                    type="submit"
                    className="bg-primary-500 hover:bg-primary-500/80 text-white px-12 py-3 rounded-lg  uppercase text-base font-medium flex items-center gap-2"
                    disabled={isLoading}
                >
                    Submit
                    <span>
                        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                    </span>
                </button>
            </div>
        </form>
    );
} 