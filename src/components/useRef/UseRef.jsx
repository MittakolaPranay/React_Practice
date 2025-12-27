import { useRef,useState} from "react";
import Button from "../common_components/Button";


function UseRef() {

    const [count, setCount] = useState(1);
    let prevCount = useRef(0);

    const incrementCount = () => {
        prevCount.current = count;
        setCount(count => count+1);
    }
    
    return (
        <div className="bg-blue-100 h-screen flex justify-center items-center">
            <div className=" flex justify-center items-center flex-col p-10 shadow-black">
                <span className="text-black font-bold text-2xl ">Previous Count : {prevCount.current}</span>
                <span className="text-black font-bold text-2xl ">Count : {count}</span>
                <Button onClick={incrementCount} label={"Increment Count"}/>
            </div>
        </div>
    ) 
}

export default UseRef;