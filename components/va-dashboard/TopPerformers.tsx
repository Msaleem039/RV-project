import React from "react";
import MainHeader from "../dashboard/MainHeader";

const performers = [
  {
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Sarah Johnson",
    role: "Senior VA",
    value: "$245K",
    deals: "12 deals",
    roleColor: "text-primary-500",
    bg: "bg-[#F0A8373B]",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Mike Davis",
    role: "VA Specialist",
    value: "$189K",
    deals: "8 deals",
    roleColor: "text-primary-500",
    bg: "bg-gray-500",
  },
  {
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    name: "Emily Chen",
    role: "Lead VA",
    value: "$156K",
    deals: "6 deals",
    roleColor: "text-primary-500",
    bg: "bg-gray-500",
  },
];

const TopPerformers = () => (
  <div className="bg-white rounded-2xl p-6 shadow-sm h-full">
    <MainHeader
  title="Top Performers"
/>
    <div className="flex flex-col gap-5 mt-4">
      {performers.map((perf, idx) => (
        <div key={idx} className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${perf.bg}`}>
            <img
              src={perf.avatar}
              alt={perf.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-normal text-gray-300 text-[1rem]">{perf.name}</div>
            <div className={`text-xs ${perf.roleColor} font-normal`}>{perf.role}</div>
          </div>
          <div className="flex flex-col items-start">
  <div className="text-success-100 font-medium text-[1.25rem]">
    {perf.value}
  </div>
  <div className="text-gray-200 font-normal text-xs ml-4">
    {perf.deals}
  </div>
</div>

        </div>
      ))}
    </div>
  </div>
);

export default TopPerformers;