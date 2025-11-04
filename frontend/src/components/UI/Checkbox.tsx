import type { ChangeEvent } from 'react';

interface CheckboxProps {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  name?: string;
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked = false,
  onChange,
  name,
  disabled = false,
}) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.checked);
    }
  };

  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        name={name}
        disabled={disabled}
        className="w-4 h-4 rounded border-gray-300 text-[#047957] focus:ring-[#047957] focus:ring-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
      />
      <span className="text-[13px] text-[#333333] select-none">
        {label}
      </span>
    </label>
  );
};

