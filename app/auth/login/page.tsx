'use client';
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Input from "@/components/core/Input";
import Select from "react-select";
import { selectStylesLight } from "@/lib/utils";
import { selectSetting } from "@/lib/helper";
import MailIcon from "@/assets/custom-icons/dashboard/EmailIcon";
import LockIcon from "@/assets/custom-icons/dashboard/MaterialIcon";
import DropdownIcon from "@/assets/custom-icons/DropdownIcon";
import Link from "next/link";
import PasswordIcon from "@/assets/custom-icons/dashboard/PasswordIcon";
import { useLoginMutation } from "@/services/Api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Cookies from 'js-cookie';
import { useDispatch } from 'react-redux';
import { setCredentials } from '@/store/slices/authSlice';
import { Loader2 } from "lucide-react";
import LoginMailIcon from "@/assets/custom-icons/dashboard/LoginMailIcon";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
  
});

const LoginPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: (values) => {
      login(values).unwrap().then((res) => {
        console.log({res});
        toast.success(res.message || 'Login successful');
        if(res.data && res.data.token){
          // Store token in cookies for SSR/middleware
          Cookies.set('token', res.data.token, { expires: 7 });
          // Store in Redux for client state
          dispatch(setCredentials({ user: res.data.user, token: res.data.token }));
          router.push("/dashboard");
        }
      }) .catch((err) => {
        console.log({err});
        toast.error(err.data.message || 'Something went wrong');
      });
    },
  });

  return (
    <div className="w-full max-w-md mx-auto">
      <h2 className="text-[2rem] font-medium text-gray-300 mb-2"
        // style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
      >Hello Again!</h2>
      <div className="text-base font-normal text-gray-300/70 my-8">Welcome Back</div>
      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <div className="relative">
          <Input
            // label="Email Address"
            name="email"
            type="email"
            placeholder="Email Address"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="pl-10 !text-gray-300 placeholder:text-gray-300/40 text-[0.8125rem] border-gray-400"
            error={formik.errors.email}
            touched={formik.touched.email}
            icon={<LoginMailIcon />}
          />
         
        </div>
        <div className="relative">
          <Input
            // label="Password"
            name="password"
            type="password"
            placeholder="Password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
           className="pl-10 !text-gray-300 placeholder:text-gray-300/40 text-[0.8125rem] border-gray-400"
            error={formik.errors.password}
            touched={formik.touched.password}
            icon={<PasswordIcon />}
          />
         
        </div>
       
        <button
          type="submit"
          className="w-full bg-primary-500 hover:bg-primary-500/80 text-white font-semibold rounded-lg py-4 transition text-sm !mt-10 flex items-center justify-center"
          disabled={isLoading}
        >
          Login
          {isLoading && <Loader2 className="w-4 h-4 ml-2 animate-spin" />}
        </button>
      </form>
      <div className="text-center mt-4">
        <Link href="/auth/forgot-password" className="text-gray-300/70 text-sm hover:underline">Forgot Password</Link>
      </div>
    </div>
  );
};

export default LoginPage;