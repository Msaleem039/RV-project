import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import React from "react";

const TablePagination = ({ currentPage, totalPages = 6, onPageChange }:any) => {
  const getPageNumbers = () => {
    const pages = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }

    return pages;
  };

  const pages = getPageNumbers();

  const handleClick = (page:any) => {
    if (page !== "..." && page !== currentPage) {
      onPageChange(page);
    }
  };

  return (
    <div className="flex items-center  justify-end gap-2 mt-2 w-full z-10   ">
      <button
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
        className={`flex items-center   gap-x-2 px-2 py-1.5 text-sm bg-white rounded-lg font-medium  ${currentPage === 1
            ? "text-[#cccccc]  "
            : "text-primary-500 hover:text-primary"
          }`}
        disabled={currentPage === 1}
      >
        {/* <ArrowLeftIcon size={14} className="text-inherit" /> */}
        Prev
      </button>

      <div className="flex items-center gap-2">
        {pages.map((page, index) => (
          <button
            key={index}
            onClick={() => handleClick(page)}
            className={`w-9 h-9 flex items-center border border-primary-980 justify-center rounded-lg text-sm font-medium ${page === "..."
              ? "cursor-default text-primary-500"
              : page === currentPage
                ? "bg-primary-500 text-white"
                : "bg-white hover:bg-white text-primary-500"
              }`}
            disabled={page === "..."}
          >
            {page}
          </button>
        ))}
      </div>


      <button
        onClick={() =>
          currentPage < totalPages && onPageChange(currentPage + 1)
        }
        className={`flex items-center gap-x-2   px-2 py-1.5 text-sm bg-white rounded-lg font-medium   ${currentPage === totalPages
            ? "text-[#cccccc]  "
            : "text-primary-500 hover:text-primary"
          }`}
        disabled={currentPage === totalPages}
      >
        Next
        {/* <ArrowRightIcon size={14} className="text-inherit" /> */}
      </button>
    </div>
  );
};

export default TablePagination;
