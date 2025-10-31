import React from "react";
import Input from "../core/Input";
import Select from "react-select";
import { useFormik } from "formik";
import * as Yup from "yup";
import { selectStyles, selectStylesLight } from "@/lib/utils";
import { selectSetting } from "@/lib/helper";
import { useRegisterMutation } from "@/services/Api";
import { Loader2 } from "lucide-react";

const roleOptions = [
  { value: "va", label: "Virtual Assistance" },
  { value: "admin", label: "Admin" },
  
];

interface AddTeamMemberFormProps {
  onCancel: () => void;
  onSubmit?: (data: any) => void;
  loading?: boolean;
}

const validationSchema = Yup.object({
  name: Yup.string().required("Full Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string().required("Phone is required"),
  role: Yup.object().shape({
    value: Yup.string().required(),
    label: Yup.string().required(),
  }).nullable().required("Role is required"),
});

const AddTeamMemberForm: React.FC<AddTeamMemberFormProps> = ({ onCancel, onSubmit, loading }) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      role: roleOptions[0],
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      if (onSubmit) onSubmit({
        ...values,
        role: values.role.value,
      });
    },
  });
  console.log(formik.values);
  console.log(formik.errors);
  return (
    <form onSubmit={formik.handleSubmit} className="w-full">
      <div className="mb-2 text-primary-500 font-semibold text-sm">ADD NEW TEAM MEMBER</div>
      <div className="mb-1 text-xs text-gray-200 font-normal">Create A New User Account With Appropriate Permissions</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 mb-6">
        <div>
          <Input
            label="Full Name"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter Full Name"
            // required
            labelColor="text-gray-300"
            className="!text-gray-300 placeholder:text-gray-200 placeholder:text-xs border-gray-400 rounded-lg"
            labelClassName="text-xs"
            touched={formik.touched.name}
            error={ formik.errors.name }
          />
        </div>
        <div>
          <Input
            label="Email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter Email Address"
            labelColor="text-gray-300"
            className="!text-gray-300 placeholder:text-gray-200 placeholder:text-xs border-gray-400 rounded-lg"
            labelClassName="text-xs"
            touched={formik.touched.email}
            error={formik.errors.email}
          />
        </div>
        <div>
          <Input
            label="Phone"
            name="phone"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter Phone Number"
            labelColor="text-gray-300"
            className="!text-gray-300 placeholder:text-gray-200 placeholder:text-xs border-gray-400 rounded-lg"
            labelClassName="text-xs"
            touched={formik.touched.phone}
            error={formik.errors.phone}
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-[8px] text-gray-300">Role</label>
          <Select
            name="role"
            options={roleOptions}
            value={formik.values.role}
            onChange={option => formik.setFieldValue("role", option)}
            onBlur={() => formik.setFieldTouched("role", true)}
            classNamePrefix="react-select"
            className="text-xs"
            styles={selectStylesLight}
            components={selectSetting}
            isSearchable={false}
          />
          {formik.touched.role && formik.errors.role && (
            <div className="text-xs text-red-500 mt-1">{(formik.errors.role as any)?.label || formik.errors.role}</div>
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
          className="bg-primary-500 text-white rounded-lg px-6 py-2 text-xs font-semibold hover:bg-primary-500/80 transition flex items-center gap-2"
          disabled={loading}
        >
          Add Team Members
          {loading && <Loader2 className="w-4 h-4 ml-2" />}
        </button>
      </div>
    </form>
  );
};

export default AddTeamMemberForm; 