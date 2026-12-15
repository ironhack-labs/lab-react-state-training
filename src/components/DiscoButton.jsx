
import { useState } from "react";

function DiscoButton() {
  const [likes, setLikes] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);

  const colors = [
    "purple",
    "blue",
    "green",
    "yellow",
    "orange",
    "red"
  ];

  function handleClick() {
    setLikes((previousLikes) => previousLikes + 1);

    setColorIndex((previousIndex) =>
      (previousIndex + 1) % colors.length
    );
  }

  return (
    <button
      onClick={handleClick}
      style={{
        backgroundColor: colors[colorIndex],
        color: "white",
        padding: "10px 20px",
        border: "none",
        cursor: "pointer"
      }}
    >
      {likes} Likes
    </button>
  );
}

export default DiscoButton;
