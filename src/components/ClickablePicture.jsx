import { useState } from 'react';
import maxence from "../assets/images/maxence.png";
import maxenceGlasses from "../assets/images/maxence-glasses.png";

function ClickablePicture() {
  const [hasGlasses, setHasGlasses] = useState(false);

  return (
    <button className="Image" onClick={() => setHasGlasses(current => !current)}
    >
      <img
        src={hasGlasses ? maxenceGlasses : maxence}
        alt="A smiling guy"
      />
    </button>
  );
}

export default ClickablePicture;