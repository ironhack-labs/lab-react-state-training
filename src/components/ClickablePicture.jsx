
import { useState } from "react";
import maxence from "../assets/images/maxence.png";
import maxenceGlasses from "../assets/images/maxence-glasses.png";

function ClickablePicture() {
  const [isClicked, setIsClicked] = useState(false);

  function handleClick() {
    setIsClicked((previousState) => !previousState);
  }

  return (
    <img
      src={isClicked ? maxenceGlasses : maxence}
      alt="Maxence"
      onClick={handleClick}
      style={{ width: "200px", cursor: "pointer" }}
    />
  );
}

export default ClickablePicture;

