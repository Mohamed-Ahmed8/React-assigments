import { useEffect, useState } from "react";

const MouseTracker = () => {
    const [mouseCoordinate, setCoordinate] = useState({X:0, Y:0});

    useEffect(()=>{
        const moseTracker = (e)=> setCoordinate({X: e.clientX, Y: e.clientY});
        window.addEventListener('mousemove',moseTracker);

        return ()=>{
            window.removeEventListener('mousemove', moseTracker);

        }
    });

    return (
        <div>
            <p>Mouse X:{mouseCoordinate.X}</p>
            <p>Mouse Y:{mouseCoordinate.Y}</p>
        </div>
    )

}
export default MouseTracker;