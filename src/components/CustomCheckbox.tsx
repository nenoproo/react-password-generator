import { IoIosCheckbox } from 'react-icons/io';
import { MdCheckBoxOutlineBlank } from 'react-icons/md';

type CustomCheckboxProps = {
  label: string;
  checked: boolean;
  onChange: () => void;
};

const CustomCheckBox = ({ label, checked, onChange }: CustomCheckboxProps) => {

  return (
    <label className="flex items-center gap-3.5 leading-none">
      <input
        type="checkbox"
        className="hidden"
        checked={checked}
        onChange={onChange}
      />

      {/* Clickable SVG wrapper */}
      <div onClick={() => !checked} className="cursor-pointer">
        {checked ? (
          <IoIosCheckbox
            className="w-6.5 h-6.5 text-accent" />
        ) : (
          <MdCheckBoxOutlineBlank className="w-6.5 h-6.5 strokeWidth={3} text-accent" />
        )}
      </div>

      <span>{label}</span>
    </label>
  );
};

export default CustomCheckBox;
