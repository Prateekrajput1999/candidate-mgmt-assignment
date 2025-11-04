import { useSearchParams } from "react-router-dom";
import { Dropdown, type DropdownOption } from "@/components/UI";

const sortOptions: DropdownOption[] = [
  { value: "none", label: "Default" },
  { value: "last_activity_new", label: "Last Activity (new to old)" },
  { value: "last_activity_old", label: "Last Activity (old to new)" },
  { value: "has_availability_yes", label: "Has Availability" },
  { value: "has_interviews_yes", label: "Has Interviews" },
];

const SortDropdown = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sortValue = searchParams.get("sort") || "none";

  const handleSortChange = (value: string) => {
    searchParams.set("sort", value);
    searchParams.set("page", "1");
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div className="mt-4">
      <Dropdown
        options={sortOptions}
        value={sortValue}
        onChange={handleSortChange}
        placeholder="Sort by..."
      />
    </div>
  );
};

export default SortDropdown;
