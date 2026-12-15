import { useState } from "react";

function LikeButton() {
  const [likes , setLikes] = useState(0);
  const handleClick =() =>{ setLikes((prev) => prev + 1)};
  const handleUnlike =() =>{ setLikes((prev)=> Math.max (0 ,prev -1 ))}
  return (
    <div>
       <button onClick={handleClick}>{likes} likes</button>
       <button onClick={handleUnlike}>{likes} unlikes</button>
    </div>
   
  );
}

export default LikeButton;
