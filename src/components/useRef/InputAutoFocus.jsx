import { useRef, useEffect} from "react"

function InputAutoFocus() {

    let inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.hover();
    },[])
    return (
        <div>
            <button
            ref={inputRef}
            >
                Click me
            </button>
        </div>
    )
}

export default InputAutoFocus;