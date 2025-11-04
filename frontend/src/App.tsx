import { useState } from "react";
import "./App.css";
import { Sidebar } from "@/components/Sidebar";
import { CandidateListHeader } from "@/components/Header";
import { CandidateList, Pagination } from "@/components/Candidate";
import { useGetCandidates } from "@/hooks/useGetCandidates";
import { CANDIDATES_PER_PAGE } from "@/constants";

import { useSearchParams } from "react-router-dom";

function App() {
  const [searchParams] = useSearchParams();
  const pageValue = Number(searchParams.get("page")) || 1;

  const [searchValue, setSearchValue] = useState("");

  // Fetch, filter, and sort candidates using custom hook
  const { candidates, isLoading } = useGetCandidates({
    searchValue,
  });

  // Calculate pagination
  const totalPages = Math.ceil(candidates.length / CANDIDATES_PER_PAGE);
  const startIndex = (pageValue - 1) * CANDIDATES_PER_PAGE;
  const endIndex = startIndex + CANDIDATES_PER_PAGE;
  const currentCandidates = candidates.slice(startIndex, endIndex);

  return (
    <div className="bg-[#f7f8f7]">
      {/* Page Title */}
      <h1 className="text-[34.59px] font-normal text-[#15372c] px-6 pt-4 pb-3 leading-[46.67px]">
        All Candidates
      </h1>

      <div className="flex">
        {/* Sidebar - Pre-built component with search, toggle, dropdown */}
        <Sidebar searchValue={searchValue} onSearchChange={setSearchValue} />

        {/* Main Content */}
        <main className="flex-1 px-6">
          {/* Results Summary and Action Buttons */}
          <CandidateListHeader candidateCount={candidates.length} />

          {/* Candidate List */}
          <CandidateList candidates={currentCandidates} isLoading={isLoading} />

          {/* Pagination */}
          {totalPages > 1 && <Pagination totalPages={totalPages} />}
        </main>
      </div>
    </div>
  );
}

export default App;
