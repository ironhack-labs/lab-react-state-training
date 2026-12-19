import { useState } from "react"
function Counter (){
    const [counter, setCounter] = useState(0)
    const handleIncrement=() =>{ setCounter((prev) => prev + 1)};
    const handleDecrement =() =>{ setCounter((prev)=> Math.max (0 ,prev -1 ))}
    return(<div style={{ display: "inline-flex", gap: "12px", padding: "12px 16px", border: "1px solid rgb(7, 137, 243)", }}>
       <button onClick={handleDecrement}> -</button>
       <span>{counter}</span>
       <button onClick={handleIncrement}> + </button>
    </div>
)}
   
export default Counter;