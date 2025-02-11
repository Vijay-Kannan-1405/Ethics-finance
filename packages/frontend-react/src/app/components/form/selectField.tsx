const SelectField = ({ lable, id, defaultValue, options }: any) => {
    return (
        <div>
            <label className="block font-normal mb-2 text-base text-[#202124CC]">
                {lable}
            </label>
            <div className="relative w-full">
                <select
                    id={id}
                    className="w-full border border-[#C0C0C0] font-normal text-base text-[#202124] rounded p-3 bg-[#F5F5F780] appearance-none pr-10"
                    defaultValue={defaultValue}
                >
                    {options?.map((val: any) => (
                        <option key={val?.id} value={val?.id}>
                            {val?.value}
                        </option>
                    ))}
                </select>
                {/* Custom Dropdown Icon */}
                <svg
                    className="absolute  right-3 top-4 transform w-6 h-6 text-gray-500 pointer-events-none"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                >
                    <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                    />
                </svg>
            </div>
        </div>
    );
};

export default SelectField;
