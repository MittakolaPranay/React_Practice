import React from "react";

const  Button = React.memo(({ label, onClick, type = "button", className = "" }) => {

    console.log("Button component re-rendered");
    return (
        <button 
        type={type} 
        onClick={onClick} 
        className={
            `${className} 
             bg-blue-500 
             text-white
             font-bold
             p-3
             rounded-lg
             border-b-stone-300
             hover:bg-blue-600
             transition
             delay-150
             `
             }>
            {label}
        </button>
    );
})

export default Button;