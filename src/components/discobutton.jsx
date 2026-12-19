import { useState } from "react";

function Discobutton() {
  const color =["purple", "blue", "green", "yellow", "orange", "red"]
  const [likes , setLikes] = useState(0);
  const backgroundColor = color[likes %color.length]
  const handleClick =() =>{ setLikes((prev) => prev + 1)};
  const handleUnlike =() =>{ setLikes((prev)=> Math.max (0 ,prev -1 ))}
  
  return (
    <div>
       <button onClick={handleClick}
       style={{backgroundColor,color:"white"}}>{likes} likes</button>
       <button onClick={handleUnlike}>{likes} unlikes</button>
    </div>
   
  );
}

export default Discobutton;
