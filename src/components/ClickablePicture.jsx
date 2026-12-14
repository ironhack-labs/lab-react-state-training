import { useState } from "react";
import picture from "../assets/images/maxence.png";
import pictureGlasses from "../assets/images/maxence-glasses.png";

function ClickablePicture() {
    const [hasGlasses, setHasGlasses] = useState(false);

    const togglePicture = () => {
        setHasGlasses(!hasGlasses);
    };

    return (
        <img
        src={hasGlasses ? pictureGlasses : picture}
        alt="Clickable"
        width="200"
        onClick={togglePicture}
        />
    );
};

export default ClickablePicture