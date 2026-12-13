import { useState } from "react";

function Counter
()
{
	const [count, counter] = useState(0);

	return (
		<div className="counter">	
			<button className="counterAdd" onClick={() => (counter(count + 1))}> + </button>
			<p className="counterNumber">{count}</p>
			<button className="counterSubtract" onClick={() => (counter(count - 1))}> - </button>
		</div>
	);
}

export default Counter;
