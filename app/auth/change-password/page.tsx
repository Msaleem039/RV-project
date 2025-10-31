'use client';
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Input from "@/components/core/Input"; 
import Link from "next/link";
import PasswordIcon from "@/assets/custom-icons/dashboard/PasswordIcon";
import { useRouter, useSearchParams } from "next/navigation";
import { useChangePasswordMutation } from "@/services/Api";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import BackLoginIcon from "@/assets/custom-icons/dashboard/BackLoginIcon";


const validationSchema = Yup.object({
  newPassword: Yup.string().required("New Password is required"),
  confirmPassword: Yup.string().required("Confirm Password is required").oneOf([Yup.ref('newPassword'), ''], 'Passwords must match'),
});

const Page = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  console.log(token);
  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema,
    onSubmit: (values) => {
      // handle login
      changePassword({
        password: values.newPassword,
        token: token,
      }).unwrap().then((res) => {
        toast.success(res.message || 'Password changed successfully');
        router.push('/auth/login');
      }).catch((err) => {
        toast.error(err.data.message || 'Something went wrong');
      });
    },
  });

  return (
    <div className="w-full max-w-md mx-auto">
    <h2
  className="text-[2rem] font-medium text-gray-300 mb-2"
  // style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
>
  Enter New Password
</h2>

      <div className="text-base font-normal text-gray-300/70 my-8">Choose strong password to secure your account.</div>
      <form onSubmit={formik.handleSubmit} className="space-y-4">

        <div className="relative">
          <Input
            // label="Password"
            name="newPassword"
            type="password"
            placeholder="New Password"
            value={formik.values.newPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="pl-10 !text-gray-300 placeholder:text-gray-300/40 text-[0.8125rem] border-gray-400"
            error={formik.errors.newPassword}
            touched={formik.touched.newPassword}
            icon={<PasswordIcon />}
          />

        </div>
        <div className="relative">
          <Input
            // label="Password"
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="pl-10 !text-gray-300 placeholder:text-gray-300/40 text-[0.8125rem] border-gray-400"
            error={formik.errors.confirmPassword}
            touched={formik.touched.confirmPassword}
            icon={<PasswordIcon />}
          />

        </div>

        <button
          type="submit"
          className="w-full bg-primary-500 hover:bg-primary-500/80 text-white font-semibold rounded-md py-4 transition text-sm mt-2 flex items-center justify-center"
          disabled={isLoading}
        >
          Set Password
          {isLoading && <Loader2 className="w-4 h-4 ml-2 animate-spin" />}
        </button>
      </form>
      <div className="text-start mt-4">
        <Link href="/auth/login" className="flex items-center gap-1 text-gray-300/70 text-sm hover:underline">
          <BackLoginIcon />
          <span className="ml-3">Back to Login</span>
        </Link>
      </div>
    </div>
  );
};

export default Page;