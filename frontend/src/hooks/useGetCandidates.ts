import { useState, useEffect, useMemo } from "react";
import type { Candidate } from "@/types/candidate";
import { useSearchParams } from "react-router-dom";
import { filterKeys, filterKeyJobTypeMapping } from "@/constants";

interface UseGetCandidatesResult {
  candidates: Candidate[];
  isLoading: boolean;
  error: Error | null;
}

interface UseGetCandidatesParams {
  searchValue: string;
}

export const useGetCandidates = ({
  searchValue,
}: UseGetCandidatesParams): UseGetCandidatesResult => {
  const [searchParams] = useSearchParams();
  const fullTextSearch = searchParams.get("full_text") === "true";
  const sortValue = searchParams.get("sort") || "";
  const [rawCandidates, setRawCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchCandidates = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (searchValue) {
          params.append("search", searchValue);
        }
        if (fullTextSearch) {
          params.append("full_text", "true"); // Add full_text parameter
        }

        const response = await fetch(
          `http://localhost:8000/api/candidates?${params}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setRawCandidates(data.candidates);
      } catch (error) {
        console.error("Error fetching candidates:", error);
        setError(
          error instanceof Error
            ? error
            : new Error("Failed to fetch candidates")
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchCandidates();
  }, [searchValue, fullTextSearch]);

  const filteredCandidates = useMemo(() => {
    try {
      let result = [...rawCandidates];

      // Check filters for each filter type
      filterKeys.forEach((filterKey) => {
        const filterValue = searchParams.get(filterKey);
        if (filterValue) {
          // Goes in this block if filter is applied
          const values = filterValue
            .split(",")
            .map((v) => v.trim().toLowerCase()); // all values of the filter
          const candidateKey = filterKeyJobTypeMapping[
            filterKey
          ] as keyof Candidate; // actul comparison key
          result = result.filter((candidate) => {
            // map on candidates to check if they satisfy filter condition
            const candidateValue = candidate[candidateKey]; // value of candidate for filter key
            return (
              candidateValue !== undefined &&
              values.includes(String(candidateValue).toLowerCase())
            ); // If truthy and matches then good to go.
          });
        }
      });

      return result;
    } catch {
      return rawCandidates;
    }
  }, [rawCandidates, searchParams]);

  // sort candidates based on dropdown selection
  const candidates = useMemo(() => {
    try {
      const candidatesCopy = [...filteredCandidates];

      const parseActivity = (isoString: string) =>
        new Date(isoString).getTime();

      switch (sortValue) {
        case "last_activity_old":
          return candidatesCopy.sort(
            (a, b) =>
              parseActivity(a.last_activity) - parseActivity(b.last_activity)
          );
        case "has_availability_yes":
          return candidatesCopy.sort((a, b) => {
            if (a.has_availability === b.has_availability) {
              return (
                parseActivity(b.last_activity) - parseActivity(a.last_activity)
              );
            }
            return a.has_availability ? -1 : 1;
          });
        case "has_interviews_yes":
          return candidatesCopy.sort((a, b) => {
            if (a.has_interviews === b.has_interviews) {
              return (
                parseActivity(b.last_activity) - parseActivity(a.last_activity)
              );
            }
            return a.has_interviews ? -1 : 1;
          });
        case "last_activity_new":
        default:
          return candidatesCopy.sort(
            (a, b) =>
              parseActivity(b.last_activity) - parseActivity(a.last_activity)
          );
      }
    } catch {
      return filteredCandidates;
    }
  }, [filteredCandidates, sortValue]);

  return { candidates, isLoading, error };
};
