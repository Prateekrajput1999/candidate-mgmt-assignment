import type { Candidate } from '@/types/candidate'

interface CandidateCardProps {
  candidate: Candidate;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({ candidate }) => {
  return (
    <div className="py-4 border-b border-[#e1e1e1] grid grid-cols-2 gap-4">
      <div>
        <div className="text-[18px] text-[#15372C] font-light">
          {candidate.name}
        </div>
        <p className="text-[13px] text-[#909090] mt-[2px]">
          {candidate.position} at {candidate.company}
        </p>
      </div>

      <div>
        <p className="text-[14px] text-[#15372C]">
          {candidate.job_title}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[13px] text-[#909090]">
            {candidate.status}
          </span>
        </div>
      </div>
    </div>
  );
};

