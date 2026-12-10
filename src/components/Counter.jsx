import { useState } from "react";

function Counter() {

    const [counter,setCounter] = useState(0)

    
    return (
        <div className="action">
            <button className="btn counterBtn" onClick={()=> setCounter(prev => prev > 0 ? --prev : prev)}> - </button>
            <p>{counter}</p>
            <button className="btn counterBtn" onClick={()=> setCounter(prev => ++prev)}> + </button>
        </div>
    );
}
export default Counter;
