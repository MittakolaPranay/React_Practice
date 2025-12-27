import { useCallback, useState } from "react";
import Button from "../common_components/Button";

function CallBackExample(){

    const[count, setCount] = useState(0);

    return <div className="h-screen bg-blue-100 flex justify-center items-center">
        <div className="flex justify-center items-center flex-col gap-3">
            <span className="text-black text-2xl font-bold">Count : {count}</span>
            <Button label={"Increment Count"} onClick={() => setCount(prev => prev + 1)}/>
            <Button label={"Normal button"}/>
        </div>
    </div>

}

export default CallBackExample;