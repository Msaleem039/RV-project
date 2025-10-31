"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import { MapPin, Phone, Clock, Mail, Loader2 } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SubNavbar from "@/components/SubNavbar";
import heroBg from "@/assets/images/hero-bg.png";
import Select from "react-select";
import choose from "@/assets/images/choose.png"
import Input from "@/components/core/Input";
import { selectStyles } from "@/lib/utils";
import Badge from "@/components/core/Badge";
import { selectSetting } from "@/lib/helper";
import { useContactUsMutation } from "@/services/Api";
import { toast } from "sonner";
import { useState } from "react";
import ChatWidget from "@/components/ChatWidget";

const rvTypeOptions = [
  { value: "Class A", label: "Class A" },
  { value: "Class B", label: "Class B" },
  { value: "Class C", label: "Class C" },
];

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "6391 Elgin St.Celina, Delaware",
  },
  {
    icon: Phone,
    title: "Phone Number",
    content: "(629) 555-0129",
  },
  {
    icon: Clock,
    title: "Opening",
    content: "Sun-10AM To 5PM",
  },
  {
    icon: Mail,
    title: "E-mail",
    content: "michael.mitc@example.com",
  },
];

export default function ContactUsPage() {
  const [contactUs, { isLoading }] = useContactUsMutation();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatType, setChatType] = useState<'general' | 'sell'>('general');
  const openChat = () => setIsChatOpen(true);
  const closeChat = () => setIsChatOpen(false);
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is a Required"),
      email: Yup.string().email("Invalid email").required("Email is a Required"),
      subject: Yup.string().required("Subject is a Required"),
      message: Yup.string().required("Message is a Required"),
    }),
    onSubmit: (values, { resetForm }) => {
      contactUs(values).unwrap().then((res) => {
        toast.success(res.message || 'Message sent successfully');
        resetForm();
      }).catch((err) => {
        toast.error(err.data.message || 'Something went wrong');
      });
    },
  });

  return (
    <div className="  min-h-screen w-full">
      <Header />

      {/* Header */}
      <div className=" pb-10 text-center  " style={{
        backgroundImage: `url(${heroBg.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        height: '100%',
      }} >
        <SubNavbar isContactUs={true} />
        <div className="flex flex-col items-center mb-4 pt-24 pb-16">

          <span className="inline-flex items-center mb-4 text-xs md:text-sm font-medium uppercase text-white">
            <span className="h-1 w-6 bg-primary-500 mr-3"></span>
            Contact Us
          </span>
          <h1 className=" text-[2.1rem] md:text-[3.125rem] font-semibold text-white ">Get In Touch Now</h1>
        </div>
      </div>

      {/* Info Cards */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16   mt-10">
        {contactInfo.map((info, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6 flex flex-col border-b border-primary-500">
            <info.icon className="w-12 h-12 bg-primary-500 text-white p-3 rounded-md mb-2" />
            <div className="  text-dark-50 mb-1 text-lg font-semibold">{info.title}</div>
            <div className="text-dark-200 text-[0.9375rem]">{info.content}</div>
          </div>
        ))}
      </div>

      <div className="container mx-auto" >

        {/* Contact Form Section */}
        <div className="   bg-dark-300 rounded-2xl flex flex-col md:flex-row gap-8 items-stretch mb-20 shadow-lg">
          {/* Form */}
          <form onSubmit={formik.handleSubmit} className="flex-1 flex flex-col gap-4 p-8">
            <Badge theme="dark" >Contact Form</Badge>
            <h2 className="text-3xl font-semibold text-white mb-4">Contact Us Now</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* <div>
                <label className="text-white text-xs font-medium mb-2 block">RV Type *</label>
                <Select
                  options={rvTypeOptions}
                  value={rvTypeOptions.find(opt => opt.value === formik.values.rvType1) || null}
                  onChange={option => formik.setFieldValue('rvType1', option ? option.value : '')}
                  styles={selectStyles}
                  placeholder="Select RV"
                  name="rvType1"
                  instanceId="rvType1"
                  isSearchable={false}
                  components={selectSetting}
                />
                {formik.touched.rvType1 && formik.errors.rvType1 && (
                  <div className="text-xs text-red-500 mt-1">{formik.errors.rvType1}</div>
                )}
              </div>
              <div>
                <label className="text-white text-xs font-medium mb-2 block">RV Type *</label>
                <Select
                  options={rvTypeOptions}
                  value={rvTypeOptions.find(opt => opt.value === formik.values.rvType2) || null}
                  onChange={option => formik.setFieldValue('rvType2', option ? option.value : '')}
                  styles={selectStyles}
                  placeholder="Select RV"
                  name="rvType2"
                  instanceId="rvType2"
                  isSearchable={false}
                  components={selectSetting}
                />
                {formik.touched.rvType2 && formik.errors.rvType2 && (
                  <div className="text-xs text-red-500 mt-1">{formik.errors.rvType2}</div>
                )}
              </div> */}
              <div>
                <Input label="Name *" name="name" value={formik.values.name} onChange={formik.handleChange} placeholder="Enter Name" className="!bg-transparent" error={formik.errors.name} touched={formik.touched.name} />
              </div>
              <div>
                <Input label="Email *" name="email" value={formik.values.email} onChange={formik.handleChange} placeholder="Enter Email" className="!bg-transparent" error={formik.errors.email} touched={formik.touched.email} />
              </div>
              <div>
                <Input label="Subject *" name="subject" value={formik.values.subject} onChange={formik.handleChange} placeholder="Enter Subject" className="!bg-transparent" error={formik.errors.subject} touched={formik.touched.subject} />
              </div>
              {/* <div>
                <Input label="Message *" name="message" value={formik.values.message} onChange={formik.handleChange} placeholder="Eg. Winnebago" className="!bg-transparent" error={formik.errors.message} touched={formik.touched.message} />
              </div> */}
              <div className="md:col-span-2">
                <label className="text-white text-xs font-medium mb-2 block">Message</label>
                <textarea
                  name="message"
                  value={formik.values.message}
                  onChange={formik.handleChange}
                  placeholder="Enter Message"
                  rows={6}
                  className="w-full bg-transparent border border-gray-100 rounded px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:border-primary-500 min-h-[60px]"
                />
                {formik.touched.message && formik.errors.message && (
                  <div className="text-xs text-red-500 mt-1">{formik.errors.message}</div>
                )}
              </div>
            </div>
            <button  disabled={isLoading} type="submit" className="text-sm mt-4 bg-primary-500 hover:bg-primary-500/80 text-white px-8 py-4 rounded-lg font-medium uppercase tracking-wide w-fit flex items-center justify-center">
            
            SEND NOW
            {isLoading && <Loader2 className="w-4 h-4 ml-2 animate-spin" />}
            </button>
          </form>
          {/* RV Image */}
          <div className="flex-1 flex items-center justify-center">
            <img
              src={choose.src}
              alt="RV"
              className="rounded-xl object-cover w-full h-72 md:h-full"
            />
          </div>
        </div>
      </div>

      <Footer openChat={openChat} setChatType={setChatType} />
      <ChatWidget isOpen={isChatOpen} closeChat={closeChat} chatType={chatType} />
    </div>
  );
} 