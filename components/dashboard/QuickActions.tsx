'use client'

import React from 'react';
import Input from '../core/Input';
import Select, { SingleValue } from 'react-select';
import { selectStylesLight } from '@/lib/utils';
import { selectSetting } from '@/lib/helper';
import TruckIcon from '@/assets/custom-icons/TruckIcon';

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

type OptionType = { value: string; label: string };
interface FormState {
  rvType: OptionType | null;
  year: OptionType | null;
  make: string;
  model: string;
  mileage: string;
  condition: OptionType | null;
  desiredPrice: string;
  owner: string;
  lien: string;
  fullName: string;
  email: string;
  phone: string;
}

const QuickActions = () => {
  const [form, setForm] = React.useState<FormState>({
    rvType: null,
    year: null,
    make: '',
    model: '',
    mileage: '',
    condition: null,
    desiredPrice: '',
    owner: '',
    lien: '',
    fullName: '',
    email: '',
    phone: '',
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <div className="bg-white rounded-r-2xl flex flex-col px-4 py-6 border border-[#F3F3F3] w-full max-w-xs">
      <span className="text-[1.25rem] font-medium mb-4 text-[#0D1128]">Details</span>
      <div className="flex items-center gap-2 py-[0.0625rem] mb-4 bg-primary-500 rounded-3xl">
        <span className=" p-2 ml-[0.125rem] rounded-full bg-white"><TruckIcon /></span>
        <span className=" font-semibold text-white text-[0.875rem]">RV Details</span>
      </div>
      <div className="flex flex-col gap-[0.0625rem]">
        <label className="text-[0.625rem] font-medium text-gray-300 ">RV Type *</label>
        <Select
          options={rvTypeOptions}
          value={form.rvType}
          onChange={(option) => setForm({ ...form, rvType: option as OptionType | null })}
          styles={selectStylesLight}
          placeholder="Select RV"
          name="rvType"
          isSearchable={false}
          components={selectSetting}
        />
        <label className="text-[0.625rem] font-medium text-gray-300 mt-2">Year *</label>
        <Select
          options={yearOptions}
          value={form.year}
          onChange={(option) => setForm({ ...form, year: option as OptionType | null })}
          styles={selectStylesLight}
          placeholder="Select Year"
          name="year"
          isSearchable={false}
          components={selectSetting}
        />
        <Input label="Make" name="make" value={form.make} onChange={handleChange} placeholder="E.G Winnebago" labelColor=" text-gray-300" className="!text-gray-300 placeholder:text-gray-200 placeholder:text-xs border-gray-400 rounded-lg" labelClassName="text-[0.6188rem] mt-1" />
        <Input label="Model" name="model" value={form.model} onChange={handleChange} placeholder="E.G View , Flying Cloud" labelColor="text-gray-300" className="!text-gray-300 placeholder:text-gray-200 placeholder:text-xs border-gray-400 rounded-lg" labelClassName="text-[0.6188rem] mt-1" />
        <Input label="Mileage/Hours" name="mileage" value={form.mileage} onChange={handleChange} placeholder="E.G 24500 Miles" labelColor="text-gray-300" className="!text-gray-300 placeholder:text-gray-200 placeholder:text-xs border-gray-400 rounded-lg" labelClassName="text-[0.6188rem] mt-1" />
        <label className="text-[0.6188rem] font-medium text-gray-300 mt-1">Condition *</label>
        <Select
          options={conditionOptions}
          value={form.condition}
          onChange={(option) => setForm({ ...form, condition: option as OptionType | null })}
          styles={selectStylesLight}
          placeholder="Select Condition"
          name="condition"
          isSearchable={false}
          components={selectSetting}
        />
        <Input label="Desired Sale Price" name="desiredPrice" value={form.desiredPrice} onChange={handleChange} placeholder="E.G 24500 Miles" labelColor="text-gray-300" className="!text-gray-300 placeholder:text-gray-200 placeholder:text-xs border-gray-400 rounded-lg" labelClassName="text-[0.6188rem] mt-1" />
      </div>

      <button className="relative flex items-center pl-8 pr-4 py-3 border border-primary-500 rounded-full text-primary-500 text-sm font-semibold mb-2 mt-6 hover:bg-[#FFF7EC] transition">
  <span className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-500 rounded-full p-2">
    <TruckIcon/>
  </span>
  <div className='ml-4'>
  Ownership Information
  </div>
</button>

<button className="relative flex items-center pl-8 pr-4 py-3 border border-primary-500 rounded-full text-primary-500 text-sm font-semibold mb-2 hover:bg-[#FFF7EC] transition">
  <span className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-500 rounded-full p-2 ">
    <TruckIcon />
  </span>
  <div className='ml-4'>
  Contact Information
  </div>
</button>

      <div className="pb-8 pt-[3.125rem] flex justify-end">
  <button className="bg-primary-500 text-white rounded-sm px-10 py-3 text-xs font-semibold hover:bg-primary-500/80 transition mt-3 ">
    SUBMIT
  </button>
</div>


    </div>
  );
};

export default QuickActions; 