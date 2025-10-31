import React from "react";
import Input from "../core/Input";
import Select from "react-select";
import { useFormik } from "formik";
import * as Yup from "yup";
import { selectStylesLight } from "@/lib/utils";
import { selectSetting } from "@/lib/helper";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import DatePickerIcon from "@/assets/custom-icons/dashboard/DatePickerIcon";
import TimeSqaureIcon from "@/assets/custom-icons/dashboard/TimeSqaureIcon";

// Types
type OptionType = {
  value: string;
  label: string;
};

interface CreateAgreementFormProps {
  onCancel: () => void;
  onSubmit?: (data: any) => void;
}

interface FormValues {
  rvDetails: string;
  agreementType: OptionType | null;
  agreedPrice: string;
  originalPrice: string;
  status: OptionType | null;
  creationDate: Date | null;
  time: Date | null;
  expirationDate: Date | null;
  assignedTo: OptionType | null;
  terms: boolean;
  notes: string;
}

// Options
const agreementTypes: OptionType[] = [
  { value: "purchase", label: "Purchase Agreement" },
  { value: "consignment", label: "Consignment Agreement" },
];
const statusOptions: OptionType[] = [
  { value: "pending", label: "Pending" },
  { value: "signed", label: "Signed" },
  { value: "completed", label: "Completed" },
];
const teamMembers: OptionType[] = [
  { value: "sarah", label: "Sarah Johnson" },
  { value: "mike", label: "Mike Davis" },
];

// Validation
const validationSchema = Yup.object({
  rvDetails: Yup.string().required("RV Details are required"),
  agreementType: Yup.object().nullable().required("Agreement Type is required"),
  agreedPrice: Yup.number().typeError("Agreed Price must be a number").required("Agreed Price is required"),
  originalPrice: Yup.number().typeError("Original Price must be a number").required("Original Price is required"),
  status: Yup.object().nullable().required("Status is required"),
  creationDate: Yup.date().nullable().required("Creation Date is required"),
  time: Yup.date().nullable().required("Time is required"),
  expirationDate: Yup.date().nullable().required("Expiration Date is required"),
  assignedTo: Yup.object().nullable().required("Assigned To is required"),
  terms: Yup.boolean().oneOf([true], "You must agree to terms and conditions"),
  notes: Yup.string(),
});

const CreateAgreementForm: React.FC<CreateAgreementFormProps> = ({ onCancel, onSubmit }) => {
  const formik = useFormik<FormValues>({
    initialValues: {
      rvDetails: "",
      agreementType: null,
      agreedPrice: "",
      originalPrice: "",
      status: null,
      creationDate: null,
      time: null,
      expirationDate: null,
      assignedTo: null,
      terms: false,
      notes: "",
    },
    validationSchema,
    onSubmit: (values) => {
      if (onSubmit) {
        onSubmit({
          ...values,
          agreementType: values.agreementType?.value,
          status: values.status?.value,
          assignedTo: values.assignedTo?.value,
        });
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="w-full">
      <div className="mb-2 text-primary-500 font-semibold text-sm">CREATE NEW AGREEMENT</div>
      <div className="mb-1 text-xs text-gray-200 font-normal">Create A New Agreement With Assigned Values</div>

      {/* BASIC DETAILS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 mb-6">
        <Input
          label="RV Details"
          name="rvDetails"
          value={formik.values.rvDetails}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="Class A Motorhome (2020)"
          labelColor="text-gray-300"
          className="!text-gray-300 placeholder:text-gray-200 placeholder:text-xs border-gray-400 rounded-lg"
          labelClassName="text-xs"
          touched={formik.touched.rvDetails}
          error={formik.errors.rvDetails}
        />

        <div>
          <label className="block text-xs font-medium mb-[8px] text-gray-300">Agreement Type</label>
          <Select
            name="agreementType"
            options={agreementTypes}
            value={formik.values.agreementType}
            onChange={(option) => formik.setFieldValue("agreementType", option)}
            onBlur={() => formik.setFieldTouched("agreementType", true)}
            styles={selectStylesLight}
            components={selectSetting}
            classNamePrefix="react-select"
            isSearchable={false}
          />
          {formik.touched.agreementType && formik.errors.agreementType && (
            <div className="text-xs text-red-500 mt-1">{(formik.errors.agreementType as any)?.label || formik.errors.agreementType}</div>
          )}
        </div>

        <Input
          label="Agreed Price"
          name="agreedPrice"
          type="number"
          value={formik.values.agreedPrice}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="$"
          labelColor="text-gray-300"
          className="!text-gray-300 placeholder:text-gray-200 placeholder:text-xs border-gray-400 rounded-lg"
          labelClassName="text-xs"
          touched={formik.touched.agreedPrice}
          error={formik.errors.agreedPrice}
        />

        <Input
          label="Original Price"
          name="originalPrice"
          type="number"
          value={formik.values.originalPrice}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="$"
          labelColor="text-gray-300"
          className="!text-gray-300 placeholder:text-gray-200 placeholder:text-xs border-gray-400 rounded-lg"
          labelClassName="text-xs"
          touched={formik.touched.originalPrice}
          error={formik.errors.originalPrice}
        />

        <div>
          <label className="block text-xs font-medium mb-[8px] text-gray-300">Status</label>
          <Select
            name="status"
            options={statusOptions}
            value={formik.values.status}
            onChange={(option) => formik.setFieldValue("status", option)}
            onBlur={() => formik.setFieldTouched("status", true)}
            styles={selectStylesLight}
            components={selectSetting}
            classNamePrefix="react-select"
            isSearchable={false}
          />
          {formik.touched.status && formik.errors.status && (
            <div className="text-xs text-red-500 mt-1">{(formik.errors.status as any)?.label || formik.errors.status}</div>
          )}
        </div>
      </div>

      {/* TIMELINE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Creation Date */}
        <div>
          <label className="block text-xs font-semibold mb-1 text-gray-300">Date</label>
          <div className="relative">
            <DatePicker
              selected={formik.values.creationDate}
              onChange={date => formik.setFieldValue("date", date)}
              onBlur={() => formik.setFieldTouched("date", true)}
              dateFormat="MM/dd/yyyy"
              placeholderText="mm/dd/yyyy"
              className="w-full border border-gray-400 rounded-lg px-3 py-3 pr-10 text-xs focus:outline-none focus:ring-2 focus:ring-primary-100 !text-gray-300 placeholder:text-gray-200 bg-transparent"
              wrapperClassName="w-full"
              dropdownMode="select"
              showDateSelect
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <DatePickerIcon color="#F0A837" size={18}  />
            </span>
          </div>
          {formik.touched.creationDate && formik.errors.creationDate && (
            <div className="text-xs text-red-500 mt-1">{formik.errors.creationDate as string}</div>
          )}
        </div>
        {/* <div>
          <label className="block text-xs font-medium mb-[8px] text-gray-300">Creation Date</label>
          <div className="relative">
            <DatePicker
              selected={formik.values.creationDate}
              onChange={(date) => formik.setFieldValue("creationDate", date)}
              onBlur={() => formik.setFieldTouched("creationDate", true)}
              dateFormat="MM/dd/yyyy"
              placeholderText="mm/dd/yyyy"
              className="w-full border border-gray-400 rounded-lg px-4 py-2.5 pr-10 text-sm bg-[#FAFAFA] focus:outline-none"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <DatePickerIcon color="#FFB547" size={18} />
            </span>
          </div>
          {formik.touched.creationDate && formik.errors.creationDate && (
            <div className="text-xs text-red-500 mt-1">{formik.errors.creationDate}</div>
          )}
        </div> */}

        {/* Date */}
        <div>
          <label className="block text-xs font-medium mb-[8px] text-gray-300">Time</label>
          <div className="relative">
            <DatePicker
              selected={formik.values.time}
              onChange={(time) => formik.setFieldValue("time", time)}
              onBlur={() => formik.setFieldTouched("time", true)}
              showTimeSelect
              showTimeSelectOnly
              timeIntervals={15}
              dateFormat="h:mm aa"
              placeholderText="--:-- --"
              className="w-full border border-gray-400 rounded-lg px-4 py-2.5 pr-10 text-sm bg-[#FAFAFA] focus:outline-none"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <TimeSqaureIcon />
            </span>
          </div>
          {formik.touched.time && formik.errors.time && (
            <div className="text-xs text-red-500 mt-1">{formik.errors.time}</div>
          )}
        </div>

        {/* Expiration Date */}
        <div>
          <label className="block text-xs font-medium mb-[8px] text-gray-300">Expiration Date</label>
          <div className="relative">
            <DatePicker
              selected={formik.values.expirationDate}
              onChange={(date) => formik.setFieldValue("expirationDate", date)}
              onBlur={() => formik.setFieldTouched("expirationDate", true)}
              dateFormat="MM/dd/yyyy"
              placeholderText="mm/dd/yyyy"
              className="w-full border border-gray-400 rounded-lg px-4 py-2.5 pr-10 text-sm bg-[#FAFAFA] focus:outline-none"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <DatePickerIcon color="#FFB547" size={18} />
            </span>
          </div>
          {formik.touched.expirationDate && formik.errors.expirationDate && (
            <div className="text-xs text-red-500 mt-1">{formik.errors.expirationDate}</div>
          )}
        </div>

        {/* Assigned To */}
        <div>
          <label className="block text-xs font-medium mb-[8px] text-gray-300">Assigned To</label>
          <Select
            name="assignedTo"
            options={teamMembers}
            value={formik.values.assignedTo}
            onChange={(option) => formik.setFieldValue("assignedTo", option)}
            onBlur={() => formik.setFieldTouched("assignedTo", true)}
            styles={selectStylesLight}
            components={selectSetting}
            classNamePrefix="react-select"
            isSearchable={false}
          />
          {formik.touched.assignedTo && formik.errors.assignedTo && (
            <div className="text-xs text-red-500 mt-1">{(formik.errors.assignedTo as any)?.label || formik.errors.assignedTo}</div>
          )}
        </div>
      </div>

      {/* Terms */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-sm text-gray-300">
          <input
            type="checkbox"
            checked={formik.values.terms}
            onChange={() => formik.setFieldValue("terms", !formik.values.terms)}
            className="accent-primary-500 w-4 h-4 rounded border border-primary-500"
          />
          <span>
            By checking, we agree to terms and conditions.
            <span className="text-primary-500 ml-1 cursor-pointer">Learn</span>
          </span>
        </label>
        {formik.touched.terms && formik.errors.terms && (
          <div className="text-xs text-red-500 mt-1">{formik.errors.terms}</div>
        )}
      </div>

      {/* Notes */}
      <div className="mb-6">
        <label className="text-xs font-medium text-gray-300 mb-2 block">Notes</label>
        <textarea
          name="notes"
          value={formik.values.notes}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="Type notes here..."
          rows={3}
          className="w-full border border-gray-400 rounded-lg px-4 py-2.5 text-sm bg-[#FAFAFA] focus:outline-none resize-none placeholder:text-xs text-gray-300"
        />
        {formik.touched.notes && formik.errors.notes && (
          <div className="text-xs text-red-500 mt-1">{formik.errors.notes}</div>
        )}
      </div>

      {/* Buttons */}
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
          className="bg-primary-500 text-white rounded-lg px-6 py-3 text-xs font-semibold hover:bg-primary-500/80 transition"
          disabled={formik.isSubmitting}
        >
          Create Agreement
        </button>
      </div>
    </form>
  );
};

export default CreateAgreementForm;
