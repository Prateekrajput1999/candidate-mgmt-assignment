import {
  ApplicationFilter,
  SearchInput,
  SortDropdown,
  FullTextToggle,
} from "./";

interface SidebarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ searchValue, onSearchChange }) => {
  return (
    <aside className="w-[248px] bg-[#f7f8f7] px-6 pt-2 pb-6">
      {/* Search Input */}
      <SearchInput value={searchValue} onChange={onSearchChange} />

      {/* Full Text Search Toggle */}
      <FullTextToggle />

      {/* Sort Dropdown */}
      <SortDropdown />

      {/* Filter Sections */}
      <ApplicationFilter />
    </aside>
  );
};

export default Sidebar;
