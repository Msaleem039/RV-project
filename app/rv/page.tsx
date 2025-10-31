"use client";
import { useState } from "react";
import { User, FileText, Truck } from "lucide-react";
import Heading from "@/components/core/Heading";
import SubTitle from "@/components/core/SubTitle";
import  ConsignDetailForm  from "./sell-your-rv/page";
import  ConsignDocumentForm  from "./consign-document/page";
import ConsignDropoffForm  from "./consign-dropoff/page";

export default function ConsignRootPage() {
  const [tab, setTab] = useState(0);
  const tabs = [
    { label: "RV Detail", icon: <User className="w-4 h-4" /> },
    { label: "Document Upload", icon: <FileText className="w-4 h-4" /> },
    { label: "Schedule Drop_Off", icon: <Truck className="w-4 h-4" /> },
  ];

  return (
    <div className="w-full max-w-full md:lg:max-w-[85%] lg:max-w-[70%] mx-auto  mt-10 mb-10">
      <div className="flex flex-col justify-center items-center">
        <span className="inline-flex items-center mb-3 text-xs md:text-sm font-medium uppercase text-white">
          <span className="h-1 w-6 bg-primary-500 mr-3"></span>
          Start Consign Now
        </span>
        <Heading theme="dark" className="text-5xl">RV Consignment</Heading>
        <SubTitle theme="dark" className="text-base">
          Our revolutionary AI and virtual assistant technology handles everything from first contact to RV drop-off.
        </SubTitle>
      </div>
      <div className=" bg-gray-200 p-8 rounded-2xl">
        {/* Tabs */}
        <div className="flex md:space-x-6  space-y-4  md:flex-row flex-col">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              onClick={() => setTab(i)}
              className={`min-w-[150px] text-sm font-medium py-2 rounded-t-lg  flex items-center gap-2 border-b-4 transition-all duration-200 text-white ${tab === i ? "    border-primary-500" : "   border-dark-500"}`}
            >
             {t.label}
            </button>
          ))}
        </div>
        {/* Step Content */}
        <div className="mt-6">
          {tab === 0 && <ConsignDetailForm />}
          {tab === 1 && <ConsignDocumentForm />}
          {tab === 2 && <ConsignDropoffForm />}
        </div>
      </div>
    </div>
  );
} 