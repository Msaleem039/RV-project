import React from 'react'

const TimeSlotSkeleton = () => {
  return (
    <div className="flex flex-col items-center justify-center p-3 py-4 rounded-lg mb-2 bg-gray-400/20 animate-pulse w-full h-[80px]">
      <div className="h-4 w-20 bg-gray-200 rounded mb-2" />
      <div className="h-3 w-12 bg-gray-200 rounded" />
    </div>
  )
}

export default TimeSlotSkeleton

export const DateSkeleton = () => (
  <div className="flex flex-col items-center justify-center p-6 rounded-lg mb-2 bg-gray-400/20 animate-pulse w-full h-[90px]">
    <div className="h-4 w-16 bg-gray-200 rounded mb-2" />
    <div className="h-5 w-8 bg-gray-200 rounded" />
  </div>
);