import { useState } from "react";
export default function LikeButton() {
  const [likes, setLikes] = useState(0);
  return (
    <div className="likes">
      <button className="one" onClick={() => setLikes(likes + 1)}>
        {likes} likes
      </button>
    </div>
  );
}
