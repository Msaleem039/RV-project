'use client';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { ChangeEvent, ReactNode } from 'react';
import Select from 'react-select';
import CheckboxIcon from '@/assets/custom-icons/CheckboxIcon';
import MarkCheckIcon from '@/assets/custom-icons/MarkCheckIcon';
import TruckIcon from '@/assets/custom-icons/TruckIcon';
import Input from '@/components/core/Input';
import { selectStyles } from '@/lib/utils';
import { selectSetting } from '@/lib/helper';
import { useCreateRvLeadMutation } from '@/services/Api';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';


interface FormValues {
    rvType: { value: string; label: string } | null;
    year: { value: string; label: string } | null;
    make: string;
    model: string;
    mileage: string;
    condition: { value: string; label: string } | null;
    desiredPrice: string;
    owner: string;
    lien: string;
    fullName: string;
    email: string;
    phone: string;
}
interface RadioGroupOption {
    label: string;
    value: string;
}
interface RadioGroupProps {
    label: string;
    name: string;
    options: RadioGroupOption[];
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}
interface SectionCardProps {
    icon: ReactNode;
    title: string;
    children: ReactNode;
}



// Reusable RadioGroup
function RadioGroup({ label, name, options, value, onChange }: RadioGroupProps) {
    return (
        <div className="flex flex-col gap-2 w-full">
            <label className="text-sm text-white mb-2 font-medium">{label}</label>
            <div className="flex gap-6 mt-1">
                {options.map((opt) => {
                    const checked = value === opt.value;
                    return (
                        <label key={opt.value} className="flex items-center gap-2 cursor-pointer select-none">
                            <span>
                                {checked ? (
                                    <MarkCheckIcon />
                                ) : (
                                    <CheckboxIcon />
                                )}
                            </span>
                            <input
                                type="radio"
                                name={name}
                                value={opt.value}
                                checked={checked}
                                onChange={onChange}
                                className="hidden"
                            />
                            <span className={`text-lg font-medium ${checked ? 'text-white' : 'text-gray-400'}`}>{opt.label}</span>
                        </label>
                    );
                })}
            </div>
        </div>
    );
}

// Section Card
function SectionCard({ icon, title, children }: SectionCardProps) {
    return (
        <div className="bg-black rounded-xl p-6 mb-6 ">
            <div className="flex items-center mb-4">
                <span className="text-primary-500 mr-2">{icon}</span>
                <span className="text-xl font-semibold text-primary-500">{title}</span>
            </div>
            {children}
        </div>
    );
}

const validationSchema = Yup.object({
    rvType: Yup.object().required('RV Type is a Required'),
    year: Yup.object().required('Year is a Required'),
    make: Yup.string().required('Make is a Required'),
    model: Yup.string().required('Model is a Required'),
    mileage: Yup.number().min(1, 'Mileage must be greater than 0').required('Mileage is a Required'),
    condition: Yup.object().required('Condition is a Required'),
    desiredPrice: Yup.string().required('desiredPrice is a Required'),
    owner: Yup.string().required('Owner is a Required'),
    lien: Yup.string().required('Lien is a Required'),
    fullName: Yup.string().required('Full Name is a Required'),
    email: Yup.string().email('Invalid email').required('Email is a Required'),
    phone: Yup.number().required('Phone is a Required'),
});

const rvTypeOptions = [
    { value: 'Class A', label: 'Class A' },
    { value: 'Class B', label: 'Class B' },
    { value: 'Class C', label: 'Class C' },
    { value: 'Travel Trailer', label: 'Travel Trailer' },
    { value: 'Fifth Wheel', label: 'Fifth Wheel' },
    { value: 'Pop-up', label: 'Pop-up' },
    { value: 'Other', label: 'Other' },
];

const currentYear = new Date().getFullYear();
const yearOptions = Array.from({ length: 30 }, (_, i) => {
  const y = currentYear - i;
  return { value: y.toString(), label: y.toString() };
});

const conditionOptions = [
    { value: 'Excellent', label: 'Excellent' },
    { value: 'Good', label: 'Good' },
    { value: 'Fair', label: 'Fair' },
];



export default function ConsignDetailForm() {
    const router = useRouter();
    const [createRvLead, { isLoading }] = useCreateRvLeadMutation();
    const formik = useFormik<FormValues>({
        initialValues: {
            rvType: null, year: null, make: '', model: '', mileage: '', condition: null, desiredPrice: '',
            owner: 'yes', lien: 'yes', fullName: '', email: '', phone: ''
        },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            
            const data = {
                rvType: values.rvType?.value || '',
                year: values.year?.value || '',
                make: values.make,
                model: values.model,
                mileage: values.mileage,
                condition: values.condition?.value,
                desiredPrice: values.desiredPrice,
                contact: {
                    name: values.fullName,
                    email: values.email,
                    phone: values.phone,
                },
                ownership: {
                    isOwner: values.owner === 'yes',
                    hasLien: values.lien === 'yes',
                }
            };
            createRvLead(data).unwrap().then((res: any) => {
                console.log({ res });
                toast.success(res?.data?.message || 'RV Lead Created Successfully',);
                resetForm();
                // router.push(`/rv/consign-confirmation?leadId=${res?.data?.lead?._id}`);
                router.push('/');


            }).catch((err: any) => {
                console.log(err);
                toast.error(err?.data?.message || 'Something went wrong');
            });
        },
    });
   
    return (
        <form onSubmit={formik.handleSubmit} className=" mt-6 ">
            <SectionCard icon={<TruckIcon />} title="RV Details">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="text-sm text-white mb-1  font-medium  ">RV Type *</label>
                        <Select
                            options={rvTypeOptions}
                            value={formik.values.rvType}
                            onChange={option => formik.setFieldValue('rvType', option)}
                            styles={selectStyles}
                            placeholder="Select RV"
                            name="rvType"
                            instanceId="rvType"
                            isSearchable={false}
                            components={selectSetting}
                        />
                        {formik.errors.rvType && formik.touched.rvType && <span className="text-red-500 text-xs">{formik.errors.rvType}</span>}
                    </div>
                    <div>
                        <label className="text-sm text-white mb-1 font-medium">Year *</label>
                        <Select
                            options={yearOptions}
                            value={formik.values.year}
                            onChange={option => formik.setFieldValue('year', option)}
                            styles={selectStyles}
                            placeholder="Select Year"
                            name="year"
                            instanceId="year"
                            isSearchable={false}
                            components={selectSetting}
                        />
                        {formik.errors.year && formik.touched.year && <span className="text-red-500 text-xs">{formik.errors.year}</span>}
                    </div>
                    <Input label="Make *" name="make" value={formik.values.make} onChange={formik.handleChange} placeholder="Eg. Winnebago" error={formik.errors.make} touched={formik.touched.make} />
                    <Input label="Model *" name="model" value={formik.values.model} onChange={formik.handleChange} placeholder="Eg. View, Flying Cloud" error={formik.errors.model} touched={formik.touched.model} />
                    <Input label="Mileage/Hours *" name="mileage" value={formik.values.mileage} onChange={formik.handleChange} placeholder="Eg. 24500 Miles" error={formik.errors.mileage} touched={formik.touched.mileage} />
                    <div>
                        <label className="text-sm text-white mb-1 font-medium">Condition *</label>
                        <Select
                            options={conditionOptions}
                            value={formik.values.condition}
                            onChange={option => formik.setFieldValue('condition', option)}
                            styles={selectStyles}
                            placeholder="Select Condition"
                            name="condition"
                            instanceId="condition"
                            isSearchable={false}
                            components={selectSetting}
                        />
                        {formik.errors.condition && formik.touched.condition && <span className="text-red-500 text-xs">{formik.errors.condition}</span>}
                    </div>
                    <Input label="Desired Sale Price *" name="desiredPrice" value={formik.values.desiredPrice} onChange={formik.handleChange} placeholder="Eg. $34999.00" error={formik.errors.desiredPrice} touched={formik.touched.desiredPrice} />
                </div>
            </SectionCard>
            <SectionCard icon={<TruckIcon />} title="Ownership Information">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <RadioGroup
                        label="Are you the owner?"
                        name="owner"
                        options={[{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }]}
                        value={formik.values.owner}
                        onChange={formik.handleChange}
                    />
                    <RadioGroup
                        label="Do you have a lien on the RV?"
                        name="lien"
                        options={[{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }]}
                        value={formik.values.lien}
                        onChange={formik.handleChange}
                    />
                </div>
            </SectionCard>
            <SectionCard icon={<TruckIcon />} title="Contact Information">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="Full Name *" name="fullName" value={formik.values.fullName} onChange={formik.handleChange} placeholder="Enter Full Name" error={formik.errors.fullName} touched={formik.touched.fullName} />
                    <Input label="Email *" name="email" value={formik.values.email} onChange={formik.handleChange} placeholder="Enter email" error={formik.errors.email} touched={formik.touched.email} />
                    <Input label="Phone Number *" name="phone" value={formik.values.phone} onChange={formik.handleChange} placeholder="Enter Phone Number" error={formik.errors.phone} touched={formik.touched.phone} />
                </div>
            </SectionCard>
            <div className="flex justify-end mt-8">
                {/* <button type="button" className="bg-white/50 text-dark-50 px-8 py-3 rounded text-sm font-normal  ">Previous</button> */}
                <button disabled={isLoading} type="submit" className="bg-primary-500 hover:bg-primary-500/80 text-white px-12 py-3 rounded-lg  uppercase text-base font-medium flex items-center gap-2">
                    Submit
                    <span>
                        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                    </span>
                </button>
            </div>
        </form>
    );
} 