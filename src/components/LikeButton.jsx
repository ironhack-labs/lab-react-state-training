import { useState } from "react";



function LikeButton() {
    const [like, setLike] = useState(0)
    
    return (
        <button className="btn likeBtn" onClick={()=>setLike((prev) => ++prev)}>{ like } Likes</button>
    );
}
export default LikeButton;
