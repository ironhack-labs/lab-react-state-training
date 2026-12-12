import { useState } from "react";

function Counter() {
  const [numbers, setNumbers] = useState(0);
  const handleClickIncrease = () => {
    setNumbers(numbers + 1);
  };

  const handleClickDecrease = () => {
    if (numbers > 0) {
      setNumbers(numbers - 1);
    }
  };
  return (
    <div>
      <button onClick={handleClickDecrease}>-</button>
      <span>{numbers}</span>
      <button onClick={handleClickIncrease}>+</button>
    </div>
  );
}

export default Counter;
