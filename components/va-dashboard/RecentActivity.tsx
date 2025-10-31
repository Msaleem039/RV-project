import React from "react";
import { ClockNewIcon } from "@/assets/icons/icons";
import MainHeader from "../dashboard/MainHeader";
import { PlusIcon } from "lucide-react";
const activities = [
  {
    title: "New lead assigned",
    desc: "John Smith - 2020 Winnebago Adventurer",
    time: "5 min ago",
  },
  {
    title: "Appointment confirmed",
    desc: "RV inspection with Sarah Johnson",
    time: "5 min ago",
  },
  {
    title: "New message received",
    desc: "Mike Davis asking about pricing",
    time: "5 min ago",
  },
  {
    title: "Document uploaded",
    desc: "Title certificate from Lisa Wilson",
    time: "5 min ago",
  },
  {
    title: "Appointment confirmed",
    desc: "RV inspection with Sarah Johnson",
    time: "5 min ago",
  },
];

const RecentActivity = () => (
  <div className="bg-white rounded-2xl shadow-sm p-6">
      <MainHeader
                title="Recent Activity"
                buttonText="View All"
                icon=''
                // onButtonClick={() => setModalOpen(true)}
            />
    <div>
      {activities.map((item, idx) => (
        <div
          key={idx}
          className={`flex items-center py-3 mt-3 ${idx !== activities.length - 1 ? "border-b border-[#97979712]" : ""}`}
        >
          <div className="mr-4 flex items-center justify-center bg-gray-500 h-10 w-10 rounded-full">
            <ClockNewIcon />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-normal text-gray-300 text-[1rem]">{item.title}</div>
            <div className="text-gray-200 text-[0.75rem] truncate">{item.desc}</div>
          </div>
          <div className="text-gray-200/60 text-[0.75rem] ml-4 flex-shrink-0 font-normal">{item.time}</div>
        </div>
      ))}
    </div>
  </div>
);

export default RecentActivity;