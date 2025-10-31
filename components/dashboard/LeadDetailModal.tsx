import React from 'react'
import Modal from '../core/Modal';
import { format } from 'date-fns';
import Select from 'react-select';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import DownloadIcon from '@/assets/custom-icons/DownloadIcon';
import { selectStylesLight } from '@/lib/utils';
import { selectSetting } from '@/lib/helper';
import { Loader2 } from 'lucide-react';
import StatusBadge from '../core/StatusBadge';

const docTypes = [
    { label: 'RV TITLES', type: 'Title' },
    { label: "DRIVER'S LICENSE", type: 'Driver License' },
    { label: 'MAINTENANCE RECORDS', type: 'Maintenance Records' },
    { label: 'ADDITIONAL PHOTOS', type: 'Photos' },
];

const reviewOptions = [
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' }, 
];

const DetailItem = ({ label, value, className }: { label: string, value: React.ReactNode, className?: string }) => (
    <div className='flex items-center justify-between gap-1'>
        <div className="text-black/50 text-xs mb-1">{label}</div>
        <div className={`font-medium text-xs ${className}`}>{value}</div>
    </div>
);

const LeadDetailModal = ({ modalOpen, setModalOpen, data, onHandleSubmit, loading, isDocumentOverview }: { modalOpen: boolean, setModalOpen: (open: boolean) => void, data: any, onHandleSubmit?: (values: any) => void, loading?: boolean, isDocumentOverview?: boolean }) => {
    const formik = useFormik({
        initialValues: {
            reviewDecision: '',
            reviewComment:  '',
        },
        validationSchema: Yup.object({
            reviewDecision: Yup.string().required('Review decision is required'),
            reviewComment: Yup.string().required('Review comment is required'),
        }),
        enableReinitialize: true,
        onSubmit: (values) => {
            onHandleSubmit && onHandleSubmit(values);
            // setModalOpen(false);
        },
    });

    if (!data) return null;
    const isAppointment = !!data.appointmentId;

    // Minimal fields for document-overview
    const docOverviewFields = [
        { label: 'Tracking ID', value: (data: any) => data._id || data.leadId, className: 'text-gray-300' },
        { label: 'No. of Document', value: (data: any) => data.documents?.length || data?.numOfDocuments, className: 'text-gray-300' },
        { label: 'Uploaded', value: (data: any) => data.formSubmittedAt ? format(new Date(data.formSubmittedAt), 'dd-MMM-yy') : data.uploadDate ? format(new Date(data.uploadDate), 'dd-MMM-yy') : '--', className: 'text-gray-300' },
        {
            label: 'Status', value: (data: any) => (
                <StatusBadge color={data?.status?.toLowerCase() || 'pending'}>{data?.status?.toLowerCase() || 'pending'}</StatusBadge>
            ), className: ''
        },
    ];

    // Full fields for other contexts
    const docDetailFields = [
        { label: 'Tracking ID', value: (data: any) => data._id || data.leadId, className: 'text-gray-300' },
        { label: 'No. of Document', value: (data: any) => data.documents?.length || data?.numOfDocuments, className: 'text-gray-300' },
        { label: 'Uploaded', value: (data: any) => data.formSubmittedAt ? format(new Date(data.formSubmittedAt), 'dd-MMM-yy') : data.uploadDate ? format(new Date(data.uploadDate), 'dd-MMM-yy') : '--', className: 'text-gray-300' },
        {
            label: 'Status', value: (data: any) => (
                <StatusBadge color={data?.status?.toLowerCase() || 'pending'}>{data?.status?.toLowerCase() || 'pending'}</StatusBadge>
            ), className: ''
        },
        { label: 'Customer', value: (data: any) => data.contact?.name || '--', className: 'text-gray-300' },
        { label: 'Email', value: (data: any) => data.contact?.email || '--', className: 'text-gray-300' },
        { label: 'RV Model', value: (data: any) => data.model || '--', className: 'text-gray-300' },
        { label: 'RV Type', value: (data: any) => data.rvType || '--', className: 'text-gray-300' },
        { label: 'Checklist', value: (data: any) => (data.checklist?.items?.length ? 'Yes' : 'No'), className: 'text-gray-300' },
        { label: 'Date', value: (data: any) => data.formSubmittedAt ? format(new Date(data.formSubmittedAt), 'dd-MMM-yy') : '--', className: 'text-gray-300' },
        // { label: 'Start Time', value: (data: any) => data.inspectionBooking?.scheduledAt ? format(new Date(data.inspectionBooking.scheduledAt), 'HH:mm') : '--', className: 'text-gray-300' },
        // { label: 'End Time', value: (data: any) => '--', className: 'text-gray-300' },
        { label: 'Phone', value: (data: any) => data.contact?.phone || '--', className: 'text-gray-300' },
    ];

    // Appointment-specific detail fields
    const appointmentDetailFields = [
        { label: 'Appointment ID', value: (data: any) => data.appointmentId || '--', className: 'text-gray-300' },
        { label: 'Slot ID', value: (data: any) => data.slotId || '--', className: 'text-gray-300' },
        { label: 'Customer', value: (data: any) => data.customer || '--', className: 'text-gray-300' },
        { label: 'Email', value: (data: any) => data.customerEmail || '--', className: 'text-gray-300' },
        { label: 'RV Model', value: (data: any) => data.rvModel || '--', className: 'text-gray-300' },
        { label: 'RV Type', value: (data: any) => data.rvType || '--', className: 'text-gray-300' },
        { label: 'Checklist', value: (data: any) => data.checklist || '--', className: 'text-gray-300' },
        { label: 'Date', value: (data: any) => data.date || '--', className: 'text-gray-300' },
        { label: 'Start Time', value: (data: any) => data.startTime || '--', className: 'text-gray-300' },
        { label: 'End Time', value: (data: any) => data.endTime || '--', className: 'text-gray-300' },
        { label: 'Status', value: (data: any) => <StatusBadge color={data.status?.toLowerCase() || 'pending'}>{data.status || 'pending'}</StatusBadge>, className: '' },
        { label: 'Phone', value: (data: any) => data?.lead?.contact?.phone || '--', className: 'text-gray-300' },

    ];

    const getDoc = (type: string) => data.documents?.find((d: any) => d.type === type);

    return (
        <Modal open={modalOpen} onClose={() => { setModalOpen(false); }} size="md">
            <div className="w-full ">
                {/* Header */}
                <div className="text-sm font-semibold mb-1 text-primary-500">
                    {isAppointment ? data.appointmentId : (data._id || data.leadId)}
                </div>
                <div className="text-gray-200/70 text-xs mb-4">
                    {isAppointment
                        ? `Appointment for ${data.customer || data.customerEmail || '--'}`
                        : (!isDocumentOverview ? `Review Document For ${data.contact?.name || '--'}` : null)}
                </div>
                {/* Details Section */}
                <div className="bg-gray-550/10 border-l-4 border-primary-500 rounded-lg p-6 mb-6">
                <div className="font-semibold text-xs text-gray-300 mb-2">Lead Info</div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                        {(isAppointment ? appointmentDetailFields : (isDocumentOverview ? docOverviewFields : docDetailFields)).map((field, idx) => (
                            <DetailItem key={field.label} label={field.label} value={typeof field.value === 'function' ? field.value(data) : field.value} className={field.className} />
                        ))}
                    </div>
                    {/* Optionally show lead info if present for appointments */}
                    {/* {isAppointment && data.lead && (
                        <div className="mt-6">
                            <div className="font-semibold text-xs text-gray-300 mb-2">Lead Info</div>
                            <div className="grid grid-cols-2 gap-4 text-xs">
                                <DetailItem label="First Name" value={data.lead.firstName || '--'} />
                                <DetailItem label="Last Name" value={data.lead.lastName || '--'} />
                                <DetailItem label="Phone" value={data.lead.phone || '--'} />
                                <DetailItem label="RV Year" value={data.lead.rvYear || '--'} />
                                <DetailItem label="RV Make" value={data.lead.rvMake || '--'} />
                            </div>
                        </div>
                    )} */}
                </div>
                {/* Review Actions for Appointments */}
                {isAppointment && (
                    // Review Actions form for appointments is commented out below:
                    <form onSubmit={formik.handleSubmit} className="mt-6 bg-gray-550/10 border-l-4 border-primary-500 rounded-lg p-6">
                        <div className="font-semibold text-sm text-gray-300 mb-3">REVIEW ACTIONS</div>
                        <div className="mb-4">
                            <label className="block text-xs font-semibold mb-1 text-gray-300">REVIEW DECISION</label>
                            <Select
                                options={reviewOptions}
                                value={reviewOptions.find(opt => opt.value === formik.values.reviewDecision)}
                                onChange={option => formik.setFieldValue('reviewDecision', option?.value)}
                                classNamePrefix="react-select"
                                className="!text-xs !bg-white "
                                isSearchable={false}
                                styles={selectStylesLight}
                                components={selectSetting}
                            />
                            {formik.touched.reviewDecision && formik.errors.reviewDecision && (
                                <div className="text-red-500 text-xs mt-1">{String(formik.errors.reviewDecision)}</div>
                            )}
                        </div>
                        <div className="mb-6">
                            <label className="block text-xs font-semibold mb-1 text-gray-300">REVIEW COMMENT</label>
                            <textarea
                                className="w-full rounded-lg border border-gray-700 px-4 py-2 text-xs min-h-[80px]"
                                placeholder="Add review comment here......."
                                name="reviewComment"
                                value={formik.values.reviewComment}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.reviewComment && formik.errors.reviewComment && (
                                <div className="text-red-500 text-xs mt-1">{String(formik.errors.reviewComment)}</div>
                            )}
                        </div>
                        <div className="flex justify-end">
                            <button
                                className="bg-primary-500 hover:bg-primary-500/80 text-white font-semibold rounded px-6 py-2 text-sm flex items-center gap-2"
                                type="submit"
                                disabled={loading}
                            >
                                Submit Review
                                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            </button>
                        </div>
                    </form>
                    // null

                )}
                {/* Only show document/review sections for leads */}
                {!isAppointment && (
                    <>
                        {/* Document Preview */}
                        {(!data.documents || data.documents.length === 0) ? (
                            <div className="bg-gray-550/10 border-l-4 border-primary-500 rounded-lg p-6 mb-6 text-center text-gray-400 font-semibold">
                                No documents available.
                            </div>
                        ) : (
                        <div className="  bg-gray-550/10 border-l-4 border-primary-500 rounded-lg p-6 mb-6">
                            <div className="font-semibold text-sm text-gray-300 mb-3">DOCUMENT PREVIEW</div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {docTypes.map(doc => {
                                    const file = getDoc(doc.type);
                                    const fileUrl = process.env.NEXT_PUBLIC_FILES_URL + file?.url;
                                    return (
                                        <div className='flex flex-col items-center' key={doc.type} >
                                            <div className="font-semibold text-xs text-gray-300 mb-2 w-full text-left">{doc.label}</div>
                                            <div key={doc.type} className="w-full rounded-lg border border-gray-700 bg-white p-4  min-h-[90px] flex flex-col justify-center">
                                                <div className="flex-1 flex items-center justify-center w-full text-black/50 text-xs mb-4 min-h-[20px]">
                                                    Document preview would appear here
                                                </div>
                                                <button
                                                    className="bg-primary-500 hover:bg-primary-500/80 text-white font-semibold rounded-lg px-4 py-2 text-xs m-auto flex items-center gap-1"
                                                    disabled={!file?.url}
                                                    onClick={() => file?.url && window.open(fileUrl, '_blank')}
                                                >
                                                    {file?.url ? <><DownloadIcon /> Download Full Document</> : 'No Document'}
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                        )}
                        {/* Review Actions */}
                        <form onSubmit={formik.handleSubmit} className="mt-6 bg-gray-550/10 border-l-4 border-primary-500 rounded-lg p-6">
                            <div className="font-semibold text-sm text-gray-300 mb-3">REVIEW ACTIONS</div>
                            <div className="mb-4">
                                <label className="block text-xs font-semibold mb-1 text-gray-300">REVIEW DECISION</label>
                                <Select
                                    options={reviewOptions}
                                    value={reviewOptions.find(opt => opt.value === formik.values.reviewDecision)}
                                    onChange={option => formik.setFieldValue('reviewDecision', option?.value)}
                                    classNamePrefix="react-select"
                                    className="!text-xs !bg-white "
                                    isSearchable={false}
                                    styles={selectStylesLight}
                                    components={selectSetting}
                                />
                                {formik.touched.reviewDecision && formik.errors.reviewDecision && (
                                    <div className="text-red-500 text-xs mt-1">{String(formik.errors.reviewDecision)}</div>
                                )}
                            </div>
                            <div className="mb-6">
                                <label className="block text-xs font-semibold mb-1 text-gray-300">REVIEW COMMENT</label>
                                <textarea
                                    className="w-full rounded-lg border border-gray-700 px-4 py-2 text-xs min-h-[80px]"
                                    placeholder="Add review comment here......."
                                    name="reviewComment"
                                    value={formik.values.reviewComment}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.touched.reviewComment && formik.errors.reviewComment && (
                                    <div className="text-red-500 text-xs mt-1">{String(formik.errors.reviewComment)}</div>
                                )}
                            </div>
                            <div className="flex justify-end">
                                <button
                                    className="bg-primary-500 hover:bg-primary-500/80 text-white font-semibold rounded px-6 py-2 text-sm flex items-center gap-2"
                                    type="submit"
                                    disabled={loading}
                                >
                                    Submit Review
                                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </Modal>
    )
}

export default LeadDetailModal