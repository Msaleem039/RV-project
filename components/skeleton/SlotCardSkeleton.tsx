import React from 'react'

const SlotCardSkeleton = () => {
  return (
    <div className="bg-[#D4D4D41A] rounded-xl shadow p-6 pt-4 relative border-t-4 border-primary-500 w-full animate-pulse">
      <div className="flex justify-between items-center mb-4">
        <span className="h-4 w-20 bg-gray-400 rounded" />
        <span className="h-2 w-6 bg-gray-400  " />
      </div>
      <div className="flex flex-col gap-4 mt-2">
        <div className="flex justify-between">
          <span className="h-3 w-14 bg-gray-400 rounded" />
          <span className="h-4 w-20 bg-gray-400 rounded" />
        </div>
        <div className="flex justify-between">
          <span className="h-3 w-14 bg-gray-400 rounded" />
          <span className="h-4 w-24 bg-gray-400 rounded" />
        </div>
        <div className="flex justify-between">
          <span className="h-3 w-14 bg-gray-400 rounded" />
          <span className="h-4 w-16 bg-gray-400 rounded" />
        </div>
        <div className="flex justify-between">
          <span className="h-3 w-14 bg-gray-400 rounded" />
          <span className="h-4 w-20 bg-gray-400 rounded" />
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="h-3 w-14 bg-gray-400 rounded" />
          <span className="h-6 w-28 bg-gray-400 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export default SlotCardSkeleton