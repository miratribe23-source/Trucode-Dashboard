import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  const [activePage, setActivePage] = useState(currentPage || 1);

  const handlePageClick = (page) => {
    if (page < 1 || page > totalPages) return;
    setActivePage(page);
    onPageChange(page);
  };

  const getPageNumbers = () => {
    if (totalPages <= 10) {
      return [...Array(totalPages).keys()].map((i) => i + 1);
    } else {
      const pages = [1, 2, 3];
      if (activePage > 5) pages.push("...");
      const middlePages = [activePage - 1, activePage, activePage + 1].filter(
        (p) => p > 3 && p < totalPages - 2
      );
      pages.push(...middlePages);
      if (activePage < totalPages - 4) pages.push("...");
      pages.push(totalPages - 2, totalPages - 1, totalPages);
      return pages;
    }
  };

  return (
    <div className="flex justify-center mt-4">
      <ul className="flex items-center gap-2 bg-white shadow-md p-2 rounded-md">
        {/* Previous Button with Heroicons */}
        <li>
          <button
            onClick={() => handlePageClick(activePage - 1)}
            disabled={activePage === 1}
            className={`p-2 rounded-md ${
              activePage === 1 ? "text-gray-400 cursor-not-allowed" : "text-primary hover:bg-primary_light"
            }`}
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
        </li>

        {/* Page Numbers */}
        {getPageNumbers().map((page, index) => (
          <li key={index}>
            {page === "..." ? (
              <span className="px-3 py-2 text-gray-500">...</span>
            ) : (
              <button
                onClick={() => handlePageClick(page)}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  activePage === page ? "bg-primary text-white" : "text-primary hover:bg-primary_light"
                }`}
              >
                {page}
              </button>
            )}
          </li>
        ))}

        {/* Next Button with Heroicons */}
        <li>
          <button
            onClick={() => handlePageClick(activePage + 1)}
            disabled={activePage === totalPages}
            className={`p-2 rounded-md ${
              activePage === totalPages ? "text-gray-400 cursor-not-allowed" : "text-primary hover:bg-primary_light"
            }`}
          >
            <ChevronRightIcon className="w-5 h-5" />
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Pagination;
