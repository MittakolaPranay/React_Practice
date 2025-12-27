import { useState } from "react";

function Counter() {

        const [count, setCount] = useState(() => {
            alert("Initial count set to 1");
            return 1;
        });

        const hanldeCounter = () => {
            setCount(count => count + 1);
            setCount(count => count + 1);
        }
    return (
        <div>
            <h1>{count}</h1>
            <button onClick={hanldeCounter}>Increment</button>
        </div>
    );
}

export default Counter;