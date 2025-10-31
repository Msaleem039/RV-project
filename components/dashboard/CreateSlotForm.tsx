'use client';
import React from "react";
import Select from "react-select";
import { useFormik } from "formik";
import * as Yup from "yup";
import {   selectStylesLight } from "@/lib/utils";
import { selectSetting } from "@/lib/helper";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; 
import DatePickerIcon from "@/assets/custom-icons/dashboard/DatePickerIcon";
import TimeSqaureIcon from "@/assets/custom-icons/dashboard/TimeSqaureIcon";
import { useCreateSlotMutation } from "@/services/Api";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { format } from "date-fns";

const durationOptions = [
  { value: "15", label: "15 Mins" },
  { value: "30", label: "30 Mins" },
  { value: "45", label: "45 Mins" },
  { value: "60", label: "60 Mins" },
  { value: "90", label: "90 Mins" },
  { value: "120", label: "120 Mins" },
];

interface CreateSlotFormProps {
  onCancel: () => void;
  refectData: () => void;
}

const validationSchema = Yup.object({
  date: Yup.date().required("Date is required").nullable(),
  startTime: Yup.date().required("Start time is required").nullable(),
  endTime: Yup.date().required("End time is required").nullable(),
  duration: Yup.object().shape({
    value: Yup.string().required(),
    label: Yup.string().required(),
  }).nullable().required("Duration is required"),
});

const CreateSlotForm: React.FC<CreateSlotFormProps> = ({ onCancel, refectData }) => {
  const [createSlot, { isLoading }] = useCreateSlotMutation();
  const formik = useFormik({
    initialValues: {
      date: new Date(),
      startTime: null,
      endTime: null,
      duration: durationOptions[3], // default 60 mins
    },
    validationSchema,
    onSubmit: (values: any) => {
      createSlot({
        date: format(values.date, 'yyyy-MM-dd'),
        startTime: format(values.startTime, 'HH:mm'),
        endTime: format(values.endTime, 'HH:mm'),
        duration: values.duration.value,
      }).unwrap().then((res) => {
        toast.success(res.message || 'Slot created successfully');
        onCancel();
        refectData();
      }).catch((err) => {
        console.log({ err });
        toast.error(err?.data?.message || 'Something went wrong');
      });
    },
  });
 

  return (
    <form onSubmit={formik.handleSubmit} className="w-full">
      <div className="mb-2 text-primary-500 font-semibold text-sm">CREATE NEW TIME SLOT</div>
      <div className="mb-1 text-xs text-gray-200/70 font-medium">Add A New Appointment Time Slot For Customers To Book</div>
      <div className="flex flex-col gap-4 mt-6 mb-6">
        <div>
          <label className="block text-xs font-semibold mb-1 text-gray-300">Date</label>
          <div className="relative">
            <DatePicker
              selected={formik.values.date}
              onChange={date => formik.setFieldValue("date", date)}
              onBlur={() => formik.setFieldTouched("date", true)}
              dateFormat="dd/MM/yyyy"
              placeholderText="dd/MM/yyyy"
              className="w-full border !bg-white border-gray-400 rounded-lg px-3 py-3 pr-10 text-xs focus:outline-none focus:ring-2 focus:ring-primary-100 !text-gray-300 placeholder:text-gray-200  "
              wrapperClassName="w-full z-[99]"
              popperClassName="!z-[9999999]"
              dropdownMode="select"
              showDateSelect
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <DatePickerIcon color="#F0A837" size={18}  />
            </span>
          </div>
          {formik.touched.date && formik.errors.date && (
            <div className="text-xs text-red-500 mt-1">{formik.errors.date as string}</div>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1 text-gray-300">Start Time</label>
          <div className="relative w-full">
            <DatePicker
              selected={formik.values.startTime}
              onChange={time => formik.setFieldValue("startTime", time)}
              onBlur={() => formik.setFieldTouched("startTime", true)}
              showTimeSelect
              showTimeSelectOnly
              timeIntervals={15}
              timeCaption="Start Time"
              dateFormat="h:mm aa"
              placeholderText="--:--"
              className="w-full border border-gray-400 rounded-lg px-3 py-3 pr-10 text-xs focus:outline-none focus:ring-2 focus:ring-primary-100 !text-gray-300 placeholder:text-gray-200 bg-transparent"
              wrapperClassName="w-full"
              popperClassName="w-full !z-[99999999]"
              popperPlacement="bottom"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <TimeSqaureIcon />
            </span>
          </div>
          {formik.touched.startTime && formik.errors.startTime && (
            <div className="text-xs text-red-500 mt-1">{formik.errors.startTime as string}</div>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1 text-gray-300">End Time</label>
          <div className="relative w-full">
            <DatePicker
              selected={formik.values.endTime}
              onChange={time => formik.setFieldValue("endTime", time)}
              onBlur={() => formik.setFieldTouched("endTime", true)}
              showTimeSelect
              showTimeSelectOnly
              timeIntervals={15}
              timeCaption="End Time"
              dateFormat="h:mm aa"
              placeholderText="--:--"
              className="w-full border border-gray-400 rounded-lg px-3 py-3 pr-10 text-xs focus:outline-none focus:ring-2 focus:ring-primary-100 !text-gray-300 placeholder:text-gray-200 bg-transparent"
              wrapperClassName="w-full"
              popperClassName="w-full !z-[99999999]"
              popperPlacement="bottom"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <TimeSqaureIcon />
            </span>
          </div>
          {formik.touched.endTime && formik.errors.endTime && (
            <div className="text-xs text-red-500 mt-1">{formik.errors.endTime as string}</div>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1 text-gray-300">Duration</label>
          <Select
          // menuIsOpen
            name="duration"
            options={durationOptions}
            value={formik.values.duration}
            onChange={option => formik.setFieldValue("duration", option)}
            onBlur={() => formik.setFieldTouched("duration", true)}
            classNamePrefix="react-select !z-[999999] "
            className="text-xs"
            menuPlacement="top"
            maxMenuHeight={150}
            styles={selectStylesLight}
            components={selectSetting}
            menuPortalTarget={document.body}
            
          />
          {formik.touched.duration && formik.errors.duration && (
            <div className="text-xs text-red-500 mt-1">{(formik.errors.duration as any)?.label || formik.errors.duration}</div>
          )}
        </div>
         
      </div>
      <div className="flex gap-3 justify-end mt-6">
        <button
          type="button"
          onClick={onCancel}

          className="border border-primary-500 text-primary-500 rounded-lg px-6 py-3 text-xs font-semibold hover:bg-primary-50 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-primary-500 text-white rounded-lg px-6 py-3 text-xs font-semibold hover:bg-primary-500/80 transition flex items-center justify-center"
          disabled={isLoading}
        >
          Create Slot
          {isLoading && <Loader2 className="w-4 h-4 ml-2 animate-spin" />}
        </button>
      </div>
    </form>
  );
};

export default CreateSlotForm; 