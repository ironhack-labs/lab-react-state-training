import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    return (
        <div className="Counter">
         <button className="MinusBtn" onClick={() => {
            if(count <=0) return;
            setCount(count-1)}}>-</button>
         <p>{count}</p>
         <button className="PlusBtn" onClick={() => setCount(count+1)}>+</button>
        </div>
    )
}

export default Counter;