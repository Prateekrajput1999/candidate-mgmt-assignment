import { ActionButtons, FilterPills } from "./";

interface CandidateListHeaderProps {
  candidateCount: number;
}

export const CandidateListHeader: React.FC<CandidateListHeaderProps> = ({
  candidateCount,
}) => {
  return (
    <div className="flex flex-col gap-4 mb-6">
      <div className="flex items-center justify-between">
        {/* Results Count */}
        <div className="flex items-center gap-2">
          <span className="text-[14px] text-[#333333]">
            Showing {candidateCount} candidate applications
          </span>
        </div>

        {/* Action Buttons */}
        <ActionButtons />
      </div>

      {/* Active Filters */}
      <FilterPills />
    </div>
  );
};
