import React from "react";
import MainHeader from "../dashboard/MainHeader";

const goals = [
  {
    label: "Revenue Target",
    value: 847,
    max: 1000,
    display: "$847K / $1M",
    align: "right",
  },
  {
    label: "Leads Converted",
    value: 47,
    max: 60,
    display: "47 / 60",
    align: "right",
  },
  {
    label: "Customer Satisfaction",
    value: 94,
    max: 100,
    display: "94%",
    align: "right",
  },
];

const MonthlyGoals = () => (
  <div className="bg-white rounded-2xl p-6 shadow-sm h-full">
        <MainHeader
  title="Monthly Goals"
/>
    <div className="flex flex-col gap-5 mt-4">
      {goals.map((goal, idx) => (
        <div key={idx}>
          <div className="flex justify-between items-center mb-1">
            <div className="text-[1rem] text-gray-300/70 font-normal">{goal.label}</div>
            <div className={`text-sm font-medium ${idx === 0 ? 'text-success-100' : 'text-[#A0A4A8]'}`}>{goal.display}</div>
          </div>
          <div className="w-full bg-[#F3F3F3] rounded-full h-1.5">
            <div
              className="bg-primary-500 h-1.5 rounded-full"
              style={{ width: `${(goal.value / goal.max) * 100}%` }}
            />
          </div>
        </div>
      ))}
      <div className="flex justify-between items-center mt-2">
        <div className="text-[1rem] font-medium text-gray-300">Overall Progress</div>
        <span className="bg-success/10 text-success text-[0.725rem] font-normal px-4 py-1 rounded-full">On Track</span>
      </div>
    </div>
  </div>
);

export default MonthlyGoals;