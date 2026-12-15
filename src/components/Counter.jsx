import { useState } from "react";
export default function Counter() {
  const [counter, setCounter] = useState(0);
  return (
    <div className="counter-wrapper">
      <button
        className="minus"
        onClick={() => counter > 0 && setCounter(counter - 1)}
      >
        -
      </button>
      {counter}
      <button className="plus" onClick={() => setCounter(counter + 1)}>
        +
      </button>
    </div>
  );
}
