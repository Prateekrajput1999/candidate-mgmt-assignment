import { useSearchParams } from "react-router-dom";
import { filterKeys } from "@/constants";

const FilterPills = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleRemoveFilter = (filterKey: string, value: string) => {
    const currentValue = searchParams.get(filterKey);
    if (!currentValue) return;

    const values = currentValue.split(",");
    const filteredValues = values.filter((v) => v !== value);

    if (filteredValues.length > 0) {
      searchParams.set(filterKey, filteredValues.join(","));
    } else {
      searchParams.delete(filterKey);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const activeFilters: Array<{ key: string; value: string }> = [];
  filterKeys.forEach((filterKey) => {
    const values = searchParams.get(filterKey)?.split(",");
    if (values && values.length > 0) {
      values.forEach((value) => {
        if (value.trim()) {
          activeFilters.push({ key: filterKey, value: value.trim() });
        }
      });
    }
  });

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {activeFilters.map((filter, index) => (
        <div
          key={`${filter.key}-${filter.value}-${index}`}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#ffffff] border border-[#E1E1E1] rounded-full text-[13px] text-[#222222]"
        >
          <span>{filter.value}</span>
          <button
            onClick={() => handleRemoveFilter(filter.key, filter.value)}
            className="flex items-center justify-center cursor-pointer w-4 h-4 hover:bg-[#f1eeee] rounded-full transition-colors"
            aria-label={`Remove ${filter.value} filter`}
          >
            <img src="x.svg" alt="Close" className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default FilterPills;
