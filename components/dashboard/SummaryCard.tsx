'use client';
import React, { ReactNode } from 'react';

type SummaryCardProps = {
  icon: ReactNode;
  value: string;
  label: string;
  percent: string;
  loading?: boolean
};

const SummaryCard: React.FC<SummaryCardProps> = ({ icon, value, label, percent, loading }) => {
  return (
    <div className="bg-white rounded-2xl p-3.5   shadow-sm shadow-primary-150 border border-gray-100 flex flex-col justify-between gap-4">
      <div className="flex items-center gap-4 w-full">
        <div className=" min-w-[60px] min-h-[60px] flex items-center justify-center bg-primary-500/20 rounded-lg text-primary-500">
          {icon}
        </div>
        <div className='w-full flex flex-col gap-3'>
          <p className="text-xs xl:text-sm font-medium text-gray-300  ">{label}</p>
          <div className="flex items-center justify-between w-full">
            {loading ? (
              <div className="animate-pulse">
                <div className="h-5 bg-gray-400 rounded-md w-8"></div>
              </div>
            ) : (
              <p className="text-sm font-normal text-gray-200">{value}</p>
            )}
          </div>
        </div>
      </div>


    </div>
  );
};

export default SummaryCard;