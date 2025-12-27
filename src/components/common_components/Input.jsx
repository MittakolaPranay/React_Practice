

function Input({ type, placeholder, value, onChange, name, id, className=""}) {
    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            name={name}
            id={id}
            className={`${className}
            border
            border-blue-800
            p-1.5
            rounded-xl
            focus:outline-none
            `}
        />
    );
}

export default Input;