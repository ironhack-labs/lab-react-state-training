import { useState } from "react";

function LikeButton() {
    const [likes, setlikes] = useState(0)

    return (
        <button onClick={() => setlikes(likes + 1)}>
            {likes} Likes
        </button>
    );
}

export default LikeButton;