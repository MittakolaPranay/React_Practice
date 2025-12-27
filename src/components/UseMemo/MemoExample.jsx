import Button from "../common_components/Button";
import { useMemo, useState } from "react";
import Input from "../common_components/Input";

function MemoExample() {

    const[count, sectCount] = useState(0);
    const[input, setInput] = useState('');

    const incrementCount = () => {
        sectCount(count => count + 1);
    }

    const expensiveCalculation = (num) => {
        console.log("expensive calculation started ");
        for(let i = 0; i < 10000000000; i++) {}
        console.log("expensive calculation completed")
        return num * num;
    }

    const double = useMemo(() => expensiveCalculation(input),[input])

    return <div className="bg-blue-100 h-screen flex justify-center items-center">
        <div className="flex justify-center items-center flex-col gap-3"> 
            <span className="text-black text-2xl font-bold">Count : {count}</span>
            <Button label={"Increment Count"} onClick={incrementCount}/>
            <span className="text-black text-2xl font-bold">Doubled value : {double}</span>
            <Input type={'number'} onChange={(e) => setInput(Number(e.target.value))} value={input}/>
        </div>
    </div>
}

export default MemoExample;