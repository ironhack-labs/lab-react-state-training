import { useState } from "react";
export default function LikeButton() {
  const [likes, setLikes] = useState(0);
  const [likes2, setLikes2] = useState(0);
  return (
    <div className="likes">
      <button className="one" onClick={() => setLikes(likes + 1)}>
        {likes} likes
      </button>
      <button className="two" onClick={() => setLikes2(likes2 + 1)}>
        {likes2} likes
      </button>
    </div>
  );
}
