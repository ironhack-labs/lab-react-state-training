import { useState } from "react";

const COLORS = ["purple", "blue", "green", "yellow", "orange", "red"];

function DiscoButton() {
  const [likes, setLikes] = useState(0);

  // Cycle through COLORS array based on the number of likes; no color if likes is 0
  const backgroundColor = likes ? COLORS[(likes - 1) % COLORS.length] : undefined;

  return (
    <button
      style={{ backgroundColor }}
      onClick={() => setLikes((prev) => prev + 1)}
    >
      {likes} {likes === 1 ? "Like" : "Likes"}
    </button>
  );
}

export default DiscoButton;
