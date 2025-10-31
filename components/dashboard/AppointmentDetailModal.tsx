import { CheckMarkIcon } from '@/assets/icons/icons';
import React from 'react';

const customerInfo = {
  avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  name: 'Sarah Johnson',
  customerId: 'RV001',
  email: 'John.Smith@Email.Com',
  phone: '+1 (555) 123-4567',
  rvDetails: '2020 Winnebago Adventurer',
  estimatedValue: '$150,000',
};

const appointmentDetails = [
  { label: 'Type', value: 'RV Inspection', valueClass: 'font-medium' },
  { label: 'Date & Time', value: <><span>23-Nov-24</span> <span className="text-primary-500 text-[0.5rem] font-normal">(2020)</span></>, valueClass: '' },
  { label: 'Duration', value: '2 Hours', valueClass: '' },
  { label: 'Meeting Type', value: 'In-Person', valueClass: '' },
  { label: 'Location', value: <><span className="font-medium">Customer Location</span><br/>123 Main St, Los Angeles, CA</>, valueClass: '' },
  { label: 'Assigned To', value: 'Sarah Johnson', valueClass: '' },
];

const statusInfo = [
  { label: 'Current Status', value: <span className="bg-success-100/10 text-success-100 px-6 py-1 rounded-full text-[0.625rem] font-normal">Confirmed</span> },
  { label: 'Reminder Sent', value: '02' },
];

const notes = 'Customer prefers morning appointments. RV is parked in driveway.';

const AppointmentDetailModal = () => (
  <div className="rounded-2xl p-5 mx-auto">
    {/* Header */}
    <div className="mb-2">
      <div className="text-primary-500 font-semibold text-sm mb-1">APPOINTMENT DETAILS - APT001</div>
      <div className="text-gray-200/70 text-xs">Manage Appointment For Sarah Johnson</div>
    </div>
    {/* Info Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      {/* Customer Information */}
      <div className="bg-[#D4D4D41A] border-l-4 border-x-primary-500 rounded-xl p-6 flex flex-col gap-3">
        <div className="font-semibold text-sm text-gray-300 mb-2">CUSTOMER INFORMATION</div>
        <div className="flex items-center gap-3 mb-2">
          <div className='w-12 h-12 bg-[#F0A8373B] rounded-2xl'>
          <img src={customerInfo.avatar} alt={customerInfo.name} className="m-1.5 rounded-full  object-cover w-9 h-9" />

            </div>
          <div>
            <div className="font-normal text-[0.8125rem] text-gray-300">{customerInfo.name}</div>
            <div className="text-primary-500 text-xs font-normal">{customerInfo.customerId}</div>
          </div>
        </div>
        <div className="flex flex-col gap-5 text-sm">
          <div className="flex justify-between"><span className="text-gray-200/70">E-Mail</span><span className="text-gray-300 text-[0.6875rem] font-medium">{customerInfo.email}</span></div>
          <div className="flex justify-between"><span className="text-gray-200/70">Phone</span><span className="text-gray-300 text-[0.6875rem] font-medium">{customerInfo.phone}</span></div>
          <div className="flex justify-between"><span className="text-gray-200/70">Customer ID</span><span className="text-gray-300 text-[0.6875rem] font-medium">{customerInfo.customerId}</span></div>
          <div className="flex justify-between"><span className="text-gray-200/70">RV Details</span><span className="text-gray-300 text-[0.6875rem] font-medium">{customerInfo.rvDetails}</span></div>
          <div className="flex justify-between"><span className="text-gray-200/70">Estimated Value</span><span className="text-success-100 text-[0.75rem] font-medium">{customerInfo.estimatedValue}</span></div>
        </div>
      </div>
      {/* Appointment Details */}
      <div className="bg-[#D4D4D41A] border-l-4 border-primary-500 rounded-xl p-6 flex flex-col gap-3">
        <div className="font-semibold text-sm text-gray-300 mb-2">APPOINTMENT DETAILS</div>
        <div className="flex flex-col gap-6 text-sm">
          {appointmentDetails.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center">
              <span className="text-[#A0A4A8] text-[0.75rem]">{item.label}</span>
              <span className={item.valueClass + ' text-right text-gray-300 text-[0.6875rem] font-medium'}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    {/* Status Card */}
    <div className="bg-[#D4D4D41A] border-l-4 border-primary-500 rounded-xl p-6 mt-6 flex flex-col gap-3">
      <div className="font-semibold text-sm text-gray-300 mb-2">STATUS</div>
      <div className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-gray-200/70 text-xs">Current Status</span>
          {statusInfo[0].value}
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-200/70 text-xs">Reminder Sent</span>
          <span className="text-gray-300 font-medium text-[0.6875rem] mr-4">{statusInfo[1].value}</span>
        </div>
      </div>
    </div>
    {/* Notes & Comments Card */}
    <div className="bg-[#D4D4D41A] border-l-4 border-[#FFB547] rounded-xl p-6 mt-6 flex flex-col gap-3">
      <div className="font-semibold text-sm text-gray-300 mb-2">NOTES & COMMENTS</div>
      <textarea
        className="w-full text-gray-200/70 border text-[0.75rem] border-gray-400 rounded-lg px-4 py-2.5 bg-white focus:outline-none resize-none"
        rows={2}
        defaultValue={notes}
      />
      <div className="flex justify-end">
        <button className="bg-primary-500 mt-3 text-white font-semibold px-6 py-3 rounded-lg text-xs hover:bg-[#ffb547cc] transition">Save Notes</button>
      </div>
    </div>
    {/* Mark as Complete Button */}
    <div className="flex justify-end mt-6">
      <button className="bg-primary-500 text-white font-semibold px-6 py-3.5 rounded-lg text-xs flex items-center gap-2 hover:bg-[#ffb547cc] transition">
<CheckMarkIcon/>
        Mark As Complete
      </button>
    </div>
  </div>
);

export default AppointmentDetailModal; 