import { useRef, useState } from "react";
import Button from "../common_components/Button";

function Timer() {

    const [seconds, setSeconds] = useState(0);
    let intervalReff = useRef(null);

    function start() {
        intervalReff.current = setInterval(() => {
            setSeconds(seconds => seconds + 1);
        },1000);
    }

    function stop() {
        clearInterval(intervalReff.current);
    }

    function reset() {
        stop();
        setSeconds(0);
    }
    return <div className="bg-blue-100 h-screen flex justify-center items-center">
        <div className="flex justify-center items-center flex-col gap-3.5">
            <span className="text-black font-bold text-2xl">Seconds : {seconds}</span>
            <Button label={'Start Seconds'} onClick={start}/>
            <Button label={'Stop Seconds'} onClick={stop}/>
            <Button label={'Reset Seconds'} onClick={reset}/>
        </div>
    </div>
}

export default Timer;