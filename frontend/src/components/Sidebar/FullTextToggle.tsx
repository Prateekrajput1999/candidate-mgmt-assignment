import { useSearchParams } from "react-router-dom";

const FullTextToggle = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const fullTextSearch = searchParams.get("full_text") === "true";

  const handleToggleChange = (checked: boolean) => {
    
    if (checked) {
      searchParams.set("full_text", "true");
    } else {
      searchParams.delete("full_text");
    }
    
    searchParams.set("page", "1");
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2">
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            id="fullTextSearch"
            checked={fullTextSearch}
            onChange={(e) => handleToggleChange(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-[50px] h-[25px] bg-[#ccd4d1] rounded-full peer peer-checked:bg-[#047957] peer-focus:ring-2 peer-focus:ring-[#047957]/20 transition-colors duration-200 ease-in-out">
            <div
              className={`absolute left-0 top-0 w-[25px] h-[25px] bg-white border-[3px] rounded-full transition-transform duration-200 ease-in-out ${
                fullTextSearch
                  ? "translate-x-[25px] border-[#047957]"
                  : "translate-x-0 border-[#ccd4d1]"
              }`}
            ></div>
          </div>
        </label>
        <label
          htmlFor="fullTextSearch"
          className="text-[13px] font-medium text-[#15372C] cursor-pointer leading-[19.5px]"
        >
          Full Text Search
        </label>
      </div>
      <p className="text-[11.6px] text-[#909090] font-light leading-[12px] mt-1">
        (Includes other details as well)
      </p>
    </div>
  );
};

export default FullTextToggle;