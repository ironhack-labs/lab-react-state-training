import { useState } from "react";

function Counter() {
const [count, setCount] = useState(0)
    return (
        <div className = "counter">
        <button onClick={() => setCount((prev) => Math.max(0, prev - 1))}>-</button>
        <span> {count}</span>
        <button onClick={() => setCount((prev) => prev + 1)}>+</button>

        </div>
       

    
    );
}

export default Counter;