import { useState } from "react";

function Counter() {
  const [counter, setCounter] = useState(0);

  return (
    <div className="counter-box">
        <button
            className="counter-btn"
            onClick={() => counter > 0 && setCounter(counter - 1)}
        >
            -
        </button>

      <span className="counter-value">{counter}</span>

      <button
        className="counter-btn"
        onClick={() => setCounter(counter + 1)}
      >
        +
      </button>
    </div>
  );
}

export default Counter;