import { useState } from 'react';

function LikeButton() {

    const [count, setCount] = useState(0);
   return (
        <button className="LikeButton" onClick={() => setCount(count+1)}>{count} Likes</button>
   )
}

export default LikeButton;