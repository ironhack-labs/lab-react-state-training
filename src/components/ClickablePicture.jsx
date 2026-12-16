import { useState } from "react";
import photo2 from "../assets/images/maxence-glasses.png";
import photo1 from "../assets/images/maxence.png";
export default function ClickablePicture() {
  const [photo, setPhoto] = useState(photo1);
  return (
    <p>
      {photo === photo1 ? (
        <img src={photo} alt="photo" onClick={() => setPhoto(photo2)} />
      ) : (
        <img src={photo} alt="photo" onClick={() => setPhoto(photo1)} />
      )}
    </p>
  );
}
