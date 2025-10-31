'use client';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Mail, MapPin, Phone } from 'lucide-react';
import Heading from '@/components/core/Heading';
import SubTitle from '@/components/core/SubTitle';
import TruckIcon from '@/assets/custom-icons/TruckIcon';
import MarkCheckIcon from '@/assets/custom-icons/MarkCheckIcon';
import CircleCheckIcon from '@/assets/custom-icons/CircleCheckIcon';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCancelAppointmentMutation, useDeleteAppointmentMutation, useGetLeadByIdQuery, useCreateRvLeadScheduleMutation } from '@/services/Api';
import StatusBadge from '@/components/core/StatusBadge';
import DeleteAlertModal from '@/components/core/DeleteAlertModal';
import { useState } from 'react';
import { toast } from 'sonner';

export default function page() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const leadId = searchParams.get('leadId');
    const title = searchParams.get('title');
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const { data: leadData } = useGetLeadByIdQuery(leadId, { skip: !leadId });
    const [cancelAppointment, { isLoading: isCancellingAppointment }] = useCancelAppointmentMutation();
    const [createRvLeadSchedule, { isLoading: isRescheduling }] = useCreateRvLeadScheduleMutation();


    console.log({ leadData });
    const leadDataDetails = leadData?.data;
    // Formik
    const formik = useFormik({
        initialValues: {
            date: '',
            time: '',
        },
        validationSchema: Yup.object({
            date: Yup.string().required('Date is required'),
            time: Yup.string().required('Time is required'),
        }),
        onSubmit: (values) => {
            alert('Scheduled for ' + values.date + ' at ' + values.time);
        },
    });

    // Reusable components
    const InfoCard = () => (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 bg-dark-400 rounded-lg p-6 mb-8">
            <div className="flex-1 flex items-start gap-3 text-white text-sm">
                <MapPin className="w-5 h-5 text-primary-500" />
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

            <div className="flex-1 flex items-start gap-3 text-white text-sm">
                <Mail className="w-5 h-5 text-primary-500" />
                <div className='flex flex-col gap-2'>
                    <div className="font-medium text-sm">Status</div>
                    <StatusBadge color={leadDataDetails?.status?.toLowerCase() || 'pending'}>{leadDataDetails?.status?.toLowerCase() || 'pending'}</StatusBadge>
                </div>
            </div>
            <div className="flex-1 flex items-start gap-3 text-white text-sm">
                <Mail className="w-5 h-5 text-primary-500" />
                <div className='flex flex-col gap-2'>
                    <div className="font-medium text-sm">RV Type</div>
                    <div className="text-xs text-white/50">{leadDataDetails?.rvType || '--'}</div>
                </div>
            </div>
            <div className="flex-1 flex items-start gap-3 text-white text-sm">
                <Mail className="w-5 h-5 text-primary-500" />
                <div className='flex flex-col gap-2'>
                    <div className="font-medium text-sm">Make </div>
                    <div className="text-xs text-white/50">{leadDataDetails?.make || '--'}</div>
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

    const handleCancelAppointment = async () => {
        try {
            await cancelAppointment({ slotId: leadDataDetails?.bookedSlots?.[0]?.slotId }).unwrap().then((res: any) => {
                toast.success(res?.data?.message || 'Appointment cancelled successfully');
                setDeleteModalOpen(false);
                router.push('/');
            }).catch((err: any) => {
                toast.error(err?.data?.message || 'Failed to cancel appointment');
            });
        } catch (err: any) {
            toast.error(err?.data?.message || 'Failed to cancel appointment');
        }
    };

    const handleReschedule = async () => {
        // if (!leadId) return;
        // try {
        //     await createRvLeadSchedule({ id: leadId, data: {/* add required data here */} }).unwrap();
        //     toast.success('Rescheduled successfully!');
        //     window.location.href = '/';
        // } catch (err: any) {
        //     toast.error(err?.data?.message || 'Failed to reschedule');
        // }

        router.push(`/rv/consign-dropoff?leadId=${leadId}&edit=true`);

    };

    return (
        <>
            <form onSubmit={formik.handleSubmit} className="bg-black rounded-xl p-4 md:p-8 mt-6 ">
                <div className='flex items-center gap-2 flex-col' >
                    <CircleCheckIcon />
                    <Heading theme='dark' className='text-2xl mt-4' >Drop-off Scheduled!</Heading>
                    <SubTitle theme='dark' className='text-xs mt-[-10px]' >Your appointment has been confirmed. We'll send you a confirmation email and SMS.</SubTitle>
                </div>
                <div className="text-primary-500 font-semibold text-xl mb-6 flex items-center gap-2">
                    <TruckIcon />
                    {title || 'Appointment Detail'}
                </div>
                <InfoCard />

                {/* Checklist */}
                <div className="bg-dark-400 rounded-lg p-6 mb-8 flex flex-col gap-3">
                    <div className="text-primary-500 font-semibold mb-4 text-xl">What's Next</div>
                    <ChecklistItem>You'll receive confirmation via email and SMS</ChecklistItem>
                    <ChecklistItem>Our team will inspect and photograph your RV</ChecklistItem>
                    <ChecklistItem>We'll create a premium listing and start marketing</ChecklistItem>
                    <ChecklistItem>You'll receive regular updates on showings and interest</ChecklistItem>
                </div>
                {leadDataDetails?.stage === 'completed' && (
                    <div className="flex justify-end mt-8 gap-4">
                        <button
                            type="button"
                            className=" !border-white border text-white px-4 py-3 rounded-md text-sm font-semibold"
                            onClick={handleReschedule}
                            disabled={isRescheduling}
                        >
                            {isRescheduling ? 'Rescheduling...' : 'Reschedule Now'}
                        </button>

                        <button 
                        type="button" 
                        className="bg-primary-500 hover:bg-primary-500/80 text-white px-4 py-3 rounded-md text-sm font-semibold" 
                        onClick={() => setDeleteModalOpen(true)}>Cancel Slot</button>
                    </div>
                )}

            </form>
            <DeleteAlertModal
                deleteModalOpen={deleteModalOpen}
                setDeleteModalOpen={setDeleteModalOpen}
                handleDeleteLead={handleCancelAppointment}
                loading={isCancellingAppointment}
                title="Cancel Slot"
                description="Are you sure you want to cancel this slot? This action cannot be undone."
                buttonText="Yes , Cancel"
                theme="dark"
            />
        </>
    );
} 