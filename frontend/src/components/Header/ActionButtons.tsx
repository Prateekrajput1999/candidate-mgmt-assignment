const ActionButtons = () => {
  return (
    <div className="flex items-center gap-3">
      {/* Generate Report Button */}
      <button className="cursor-pointer px-4 py-1 text-[14px] text-[#047957] border border-[#047957] rounded-lg hover:bg-[#047957]/5 transition-colors flex items-center gap-2">
        <span>Generate Report</span>
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Add Candidate Button */}
      <button className="cursor-pointer px-4 py-1 text-[14px] text-[#047957] border border-[#047957] rounded-lg hover:bg-[#047957]/5 transition-colors flex items-center gap-2">
        <span>+</span>
        <span>Add Candidate</span>
      </button>

      {/* Bulk Actions Button */}
      <button className="cursor-pointer px-4 py-1 text-[14px] text-[#047957] border border-[#047957] rounded-lg hover:bg-[#047957]/5 transition-colors flex items-center gap-2">
        Bulk Actions
      </button>
    </div>
  );
};

export default ActionButtons;
