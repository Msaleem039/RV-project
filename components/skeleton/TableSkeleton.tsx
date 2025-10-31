import React from 'react'

const TableSkeleton = () => {
  const skeletonRows = Array(8).fill(0);

  // These widths are based on the column definitions in the lead management page.
  const columnWidths = [
    'flex-[2_2_0%]', // Tracking ID (grow 2)
    'flex-[2_2_0%]', // Mail (grow 2)
    'flex-[2_2_0%]', // Document (grow 2)
    'flex-[1.2_1.2_0%]', // Submitted Date (grow 1.2)
    'flex-[1.2_1.2_0%]', // Status (grow 1.2)
    'flex-[1_1_0%]',   // Actions (default grow 1)
  ];

  return (
    <div className="w-full animate-pulse space-y-4 py-4">
      {skeletonRows.map((_, i) => (
        <div key={i} className="flex w-full items-center justify-between px-4 h-10 gap-4">
          {columnWidths.map((width, j) => (
            <div key={j} className={width}>
              <div className="h-4 bg-gray-400 rounded"></div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default TableSkeleton