import { useState } from "react";
import regularPic from "../assets/images/maxence.png";
import picWithGlasses from "../assets/images/maxence-glasses.png";

function ClickablePicture() {
  const [hasGlasses, setHasGlasses] = useState(false);

  return (
    <img
      src={hasGlasses ? picWithGlasses : regularPic}
      alt="Clickable picture"
      onClick={() => setHasGlasses(!hasGlasses)}
    />
  );
}

export default ClickablePicture;
