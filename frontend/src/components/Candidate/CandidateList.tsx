import { CandidateCard } from './';
import type { Candidate } from '@/types/candidate';

interface CandidateListProps {
  candidates: Candidate[];
  isLoading: boolean;
}

export const CandidateList: React.FC<CandidateListProps> = ({
  candidates,
  isLoading,
}) => {
  return (
    <div className="bg-white rounded-lg">
      <div className="grid grid-cols-2 gap-4 px-4 py-3 border border-[#E1E1E1] bg-[#f7f8f7]">
        <div className="text-[13px] font-light text-[#909090]">Name</div>
        <div className="text-[13px] font-light text-[#909090]">Job/Status</div>
      </div>

      <div className="px-4 border border-[#E1E1E1] border-t-0">
        {isLoading ? (
          <div className="py-8 text-center text-[#909090]">Loading...</div>
        ) : candidates.length === 0 ? (
          <div className="py-8 text-center text-[#909090]">No candidates found</div>
        ) : (
          candidates.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))
        )}
      </div>
    </div>
  );
};

