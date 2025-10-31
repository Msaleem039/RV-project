'use client';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { FileText, Loader2, X } from 'lucide-react';
import TruckIcon from '@/assets/custom-icons/TruckIcon';
import UploadIcon from '@/assets/custom-icons/UploadIcon';
import { useUploadRvLeadDocumentMutation } from '@/services/Api';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

export default function ConsignDocumentForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    // const trackingId = searchParams.get('trackingId');
    const leadId = searchParams.get('leadId');
    const [uploadRvLeadDocument, { isLoading }] = useUploadRvLeadDocumentMutation();
    // File upload Formik
    const formik = useFormik({
        initialValues: {
            rvTitle: null,
            driversLicense: null,
            maintenanceRecords: null,
            additionalPhotos: null,
        },
        validationSchema: Yup.object({
            rvTitle: Yup.mixed().required('RV Title is a Required'),
            driversLicense: Yup.mixed().required('Driver\'s License is a Required'),
            maintenanceRecords: Yup.mixed().required('Maintenance Records is a Required'),
            additionalPhotos: Yup.mixed().required('Additional Photos is a Required'),
        }),
        onSubmit: (values, { resetForm }) => {
            const formData = new FormData();
            if (values.rvTitle) formData.append('rvTitle', values.rvTitle);
            if (values.driversLicense) formData.append('driversLicense', values.driversLicense);
            if (values.maintenanceRecords) formData.append('maintenanceRecords', values.maintenanceRecords);
            if (values.additionalPhotos) formData.append('additionalPhotos', values.additionalPhotos);
            uploadRvLeadDocument({id: leadId || '', data: formData}).unwrap().then((res: any) => {
                console.log({res});
                toast.success(res?.data?.message || 'Documents Uploaded Successfully',);
                resetForm();
                // router.push(`/rv/consign-confirmation?leadId=${res?.data?.lead?._id}`);
                router.push('/');

            }).catch((err: any) => {
                console.log(err);
                toast.error(err?.data?.message || 'Something went wrong',);
            });
        },
    });

    // File upload handler
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
        if (e.currentTarget.files && e.currentTarget.files[0]) {
            const file = e.currentTarget.files[0];
    
            const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp', 'image/bmp', 'image/svg+xml', 'image/tiff'];
    
            if (!validTypes.includes(file.type)) {
                toast.error(`Invalid file type for ${field}. Only images and PDFs are allowed.`);
                return;
            }
    
            if (file.size > 10 * 1024 * 1024) { // 10MB
                toast.error('File size must be less than 10MB');
                return;
            }
    
            formik.setFieldValue(field, file);
        }
    };
    

    // Drag & drop handler
    const handleDrop = (e: React.DragEvent<HTMLLabelElement>, field: string) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            formik.setFieldValue(field, e.dataTransfer.files[0]);
        }
    };

    // Upload Card
    type UploadField = 'rvTitle' | 'driversLicense' | 'maintenanceRecords' | 'additionalPhotos';

    const UploadCard = ({
        label,
        description,
        field,
        required,
    }: { label: string; description: string; field: UploadField; required?: boolean }) => {
        const file = formik.values[field] as File | null;
        const isImage = file && ['image/jpeg', 'image/png', 'image/jpg'].includes(file.type);
        const handleRemove = () => formik.setFieldValue(field, null);
        return (
            <div className="mb-8 border-2 border-dashed border-white/50 p-4 rounded-md">
                <div className="text-white text-sm font-semibold mb-1 flex items-start gap-2">
                    <TruckIcon color="#FFF" size={20} />
                    <div>
                        {label} {required && <span className="text-primary-500">*</span>}

                        <div className="text-xs font-normal text-white/50 mb-2 mt-1">{description}</div>
                    </div>
                </div>
                {file ? (
                    <div className="relative flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-8 min-h-[80px] bg-black border-gray-600">
                        {/* Remove button */}
                        <button
                            type="button"
                            onClick={handleRemove}
                            className="absolute top-2 right-2 bg-gray-800 hover:bg-red-600 rounded-full p-1 z-10"
                            aria-label="Remove file"
                        >
                            <X className="w-4 h-4 text-white" />
                        </button>
                        {isImage ? (
                            <img
                                src={URL.createObjectURL(file)}
                                alt="Preview"
                                className="  h-20  object-contain rounded  "
                                onLoad={e => URL.revokeObjectURL((e.target as HTMLImageElement).src)}
                            />
                        ) : (
                            <div className="flex items-center gap-2 text-xs text-white">
                                <FileText className="w-4 h-4 text-primary-500" />
                                {file.name}
                            </div>
                        )}
                    </div>
                ) : (
                    <label
                        className={`flex flex-col items-center justify-center   rounded-lg p-8 cursor-pointer transition-colors duration-200 bg-dark-400 ${formik.errors[field] && formik.touched[field] ? 'border-red-500' : 'border-gray-600 hover:border-primary-500'}`}
                        onDrop={e => handleDrop(e, field)}
                        onDragOver={e => e.preventDefault()}
                    >
                        <UploadIcon />
                        <span className="text-white my-2 text-base">Click to upload or drag & drop</span>
                        <span className="text-xs text-white/60 mb-2">PDF AND All Image type up to 10 MB</span>
                        <input
                            type="file"
                            className="hidden"
                            onChange={e => handleFileChange(e, field)}
                        />
                    </label>
                )}
                {formik.errors[field] && formik.touched[field] && (
                    <div className="text-xs text-red-500 mt-1">{formik.errors[field] as string}</div>
                )}
            </div>
        );
    };

    return (
        <form onSubmit={formik.handleSubmit} className="bg-black rounded-xl p-4 md:p-8 mt-6  ">
            <div className="text-primary-500 font-semibold text-xl mb-6 flex items-center gap-2">
                <TruckIcon />
                Upload Required Documents
            </div>
            <UploadCard
                label="RV Titles"
                description="Clear title or lienholder information."
                field="rvTitle"
                required
            />
            <UploadCard
                label="Driver's License"
                description="Government-issued photo ID"
                field="driversLicense"
                required
            />
            <UploadCard
                label="Maintenance Records"
                description="Maintenance Records Service history and receipts (optional)"
                field="maintenanceRecords"
                required
            />
            <UploadCard
                label="Additional Photos"
                description="Interior and exterior photos"
                field="additionalPhotos"
                required
            />
            <div className="flex justify-end mt-8">
                {/* <button type="button" className="bg-white/50 text-dark-50 px-8 py-3 rounded  text-sm font-normal  ">Previous</button> */}
                <button  disabled={isLoading} type="submit" className="bg-primary-500 hover:bg-primary-500/80 text-white px-12 py-3 rounded-lg  uppercase text-base font-medium flex items-center gap-2">
               

                Submit
 
                <span>
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                </span>
                </button>
            </div>
        </form>
    );
} 