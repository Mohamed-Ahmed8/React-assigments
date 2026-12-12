import { useEffect } from "react";
import { useState } from "react"

const Countdown = ()=> {
    const [startTime, setStartTime] = useState(20);
    const [leftTime, setLeftTime] = useState(20);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(()=>{
        let timeRunner;
        if(isRunning && leftTime > 0){
          timeRunner =  setInterval(()=>{
                setLeftTime((previous)=> previous - 1)
            },1000);
        }
        return ()=> clearInterval(timeRunner);

    },[isRunning, leftTime]);

    const startHandle = ()=> {
        if(leftTime > 0){
            setIsRunning(true);
        }
    }
    const stopHandle = ()=>{
        setIsRunning(false);
    }
    const resetHandle = ()=>{
        setIsRunning(false);
        setLeftTime(startTime);
    };

    const handleInput =(e)=> {
        const value = Number(e.target.value);
        setStartTime(value);
        setLeftTime(value);
        setIsRunning(false);
    }
 


    
    return (
        <div>
            <h1>Counter Time</h1>
            <label>Set Time:</label>
            <input type="Number" name="" id="startTime"
            value={startTime} onChange={handleInput} 
            
            />
            <h3>Time left:{leftTime} Seconds</h3>
            <button onClick={startHandle} disabled = {isRunning || leftTime === 0}>
                Start
            </button>
            <button onClick={stopHandle} disabled = {!isRunning}>
                Stop
            </button>
            <button onClick={resetHandle}>
                Reset
            </button>
        </div>
    )

}
export default Countdown