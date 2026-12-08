
import { ChevronLeft, ChevronRight } from "lucide-react";

function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];

  if (currentPage > 3) {
    pages.push("left-ellipsis");
  }

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  for (let page = start; page <= end; page++) {
    pages.push(page);
  }

  if (currentPage < totalPages - 2) {
    pages.push("right-ellipsis");
  }

  pages.push(totalPages);

  return pages;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  const pages = getPageNumbers(currentPage, totalPages);

  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Product pagination"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Go to previous page"
        className="flex items-center gap-1 rounded-xl border border-[#EAE4E8] bg-white px-4 py-2.5 text-sm font-semibold text-[#5B505B] transition hover:border-[#8B6F8E] hover:text-[#8B6F8E] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={17} />
        Previous
      </button>

      {pages.map((page) =>
        typeof page === "number" ? (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-label={`Go to page ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
            className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition ${
              currentPage === page
                ? "bg-[#8B6F8E] text-white shadow-md shadow-[#8B6F8E]/20"
                : "border border-[#EAE4E8] bg-white text-[#5B505B] hover:border-[#8B6F8E] hover:text-[#8B6F8E]"
            }`}
          >
            {page}
          </button>
        ) : (
          <span
            key={page}
            aria-hidden="true"
            className="px-1 text-[#8B6F8E]"
          >
            ...
          </span>
        )
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Go to next page"
        className="flex items-center gap-1 rounded-xl border border-[#EAE4E8] bg-white px-4 py-2.5 text-sm font-semibold text-[#5B505B] transition hover:border-[#8B6F8E] hover:text-[#8B6F8E] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
        <ChevronRight size={17} />
      </button>
    </nav>
  );
}

