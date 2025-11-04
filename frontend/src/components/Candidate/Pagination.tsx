import { useSearchParams } from "react-router-dom";

interface PaginationProps {
  totalPages: number;
}

export const Pagination: React.FC<PaginationProps> = ({ totalPages }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }

    return pages;
  };

  const onPageChange = (page: number) => {
    searchParams.set("page", page.toString());
    setSearchParams(searchParams);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-8 mb-4">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous Page Button"
        className="w-8 h-8 cursor-pointer flex items-center justify-center text-[#909090] hover:text-[#333333] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <img
          src="arrow-right.svg"
          alt="arrow-right"
          className="w-5 h-5 rotate-180"
        />
      </button>

      {/* Page Numbers */}
      {getPageNumbers().map((page) => {
        const pageNum = page as number;
        const isActive = pageNum === currentPage;

        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            disabled={isActive}
            className={`cursor-pointer w-8 h-8 flex items-center justify-center text-[14px] rounded transition-colors ${
              isActive
                ? "bg-[#e1e1e1] text-[#333333] font-medium"
                : "text-[#333333] hover:bg-gray-100"
            }`}
          >
            {pageNum}
          </button>
        );
      })}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next Page Button"
        className="w-8 h-8 flex items-center justify-center text-[#909090] cursor-pointer hover:text-[#333333] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <img src="arrow-right.svg" alt="arrow-right" className="w-5 h-5" />
      </button>
    </div>
  );
};
