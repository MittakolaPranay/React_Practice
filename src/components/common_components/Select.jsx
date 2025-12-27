
function Select({ options, value, onChange, className = "", defaultOption = "" }) {
    return (
        <select 
        value={value} 
        onChange={onChange} 
        className={
            `${className}
            min-w-50
            border
            border-blue-700
            p-2
            rounded-lg
            focus:outline-none
            `
        }>

            {defaultOption && (
                <option value="">{defaultOption}</option>
            )}

            {options.map((option, index) => (
                <option key={index} value={option.value} className="border border-blue-700">
                    {option.label}
                </option>
            ))}
        </select>
    );
}

export default Select;