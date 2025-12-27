import { useCallback, useEffect, useRef, useState } from "react";
import Button from "../common_components/Button";

function Example2() {
    const[count, setCount] = useState(0);

    const expensiveCalculation= useCallback(() => {
        let value = 1;
        for(let i = 1; i < 10; i++) {
            value = value * i;
        }
        return value;
    },[]);

   return <div className="h-screen bg-blue-100 flex justify-center items-center">
        <div className="flex justify-center items-center flex-col gap-3">
            <span className="text-black text-2xl font-bold">Count : {count}</span>
            <span className="text-black text-2xl font-bold">Expensive Calculation value : {expensiveCalculation()}</span>
            <Button label={"Increment Count"} onClick={() => setCount(prev => prev + 1)}/>
        </div>
    </div>
}

export default Example2;