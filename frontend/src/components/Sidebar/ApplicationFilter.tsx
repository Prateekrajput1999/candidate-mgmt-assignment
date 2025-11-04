import { useSearchParams } from "react-router-dom";
import { CollapsibleSection, Checkbox } from "@/components/UI";
import { filterTypes } from "@/constants";

const ApplicationFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleCheckboxChange = (
    filterKey: string,
    option: string,
    checked: boolean
  ) => {
    const currentValue = searchParams.get(filterKey);
    const values = currentValue ? currentValue.split(",") : [];

    if (checked) {
      // Add the option if it's not already present
      if (!values.includes(option)) {
        values.push(option);
        searchParams.set(filterKey, values.join(","));
      }
    } else {
      // Remove the option
      const filteredValues = values.filter((v) => v !== option);
      if (filteredValues.length > 0) {
        searchParams.set(filterKey, filteredValues.join(","));
      } else {
        searchParams.delete(filterKey);
      }
    }
    setSearchParams(searchParams, { replace: true });
  };

  const isChecked = (filterKey: string, option: string): boolean => {
    const currentValue = searchParams.get(filterKey);
    if (!currentValue) return false;
    const values = currentValue.split(",");
    return values.includes(option);
  };

  const handleResetFilters = () => {
    Object.values(filterTypes).forEach((filterType) => {
      searchParams.delete(filterType.key);
    });
    setSearchParams(searchParams);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="mt-6">
        {Object.entries(filterTypes).map(([title, filterType]) => (
          <CollapsibleSection key={filterType.key} title={title}>
            <div className="space-y-2">
              {filterType.options.map((option) => (
                <Checkbox
                  key={option}
                  label={option}
                  checked={isChecked(filterType.key, option)}
                  onChange={(checked) =>
                    handleCheckboxChange(filterType.key, option, checked)
                  }
                  name={filterType.key}
                />
              ))}
            </div>
          </CollapsibleSection>
        ))}
      </div>
      <button
        onClick={handleResetFilters}
        className="cursor-pointer mt-6 w-full px-4 py-2 text-[#3574D6] text-[13.9px] font-light flex items-center justify-center gap-2 hover:underline"
      >
        <img src="reset.svg" alt="Reset Filters" className="w-5 h-5" />
        <span>Reset Filters</span>
      </button>
    </>
  );
};

export default ApplicationFilter;
