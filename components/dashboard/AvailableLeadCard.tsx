import React from 'react';
import { DollarSign, Calendar, Tag } from 'lucide-react';
import { VaLead1Icon, VaLead2Icon, VaLead3Icon, VaLead4Icon } from '@/assets/icons/icons';

interface AvailableLeadCardProps {
  name: string;
  rvId: string;
  price: string;
  type: string;
  submissionDate: string;
  onClaim?: () => void;
}

const AvailableLeadCard: React.FC<AvailableLeadCardProps> = ({
  name,
  rvId,
  price,
  type,
  submissionDate,
  onClaim,
}) => (
  <div className="bg-[#F0A8370D] border border-primary-500  border-l-4 rounded-3xl shadow p-6 flex flex-col justify-between w-full">
    <div className="flex justify-between items-center mb-4">
      <span className="font-medium text-[1.125rem] text-gray-300">Lead-{name}</span>
      <button
        className="bg-primary-500  text-white font-semibold px-5 py-2 rounded-lg text-xs shadow-none hover:bg-[#ffb547cc] transition"
        onClick={onClaim}
      >
        Claim Lead
      </button>
    </div>
    <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm mt-2">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <VaLead1Icon />
          <span className="text-gray-300 font-normal text-sm">{rvId}</span>
        </div>
        <span className="text-gray-200 text-xs ml-7">ID</span>
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
        <VaLead2Icon />
          <span className="text-success-100 font-normal font-sm">{price}</span>
        </div>
        <span className="text-gray-200 text-xs ml-7">Price</span>
      </div>
      <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
      <VaLead3Icon />
        <span className="text-gray-300 font-normal text-sm">{type}</span>
        </div>
        <span className="text-gray-200 text-xs ml-6">Type</span>
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
        <VaLead4Icon />
          <span className="text-gray-300 font-normal text-sm">{submissionDate}</span>
        </div>
        <span className="text-gray-200 text-xs ml-5">Submission Date</span>
      </div>
    </div>
  </div>
);

export default AvailableLeadCard; 