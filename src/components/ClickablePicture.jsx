import imageWithoutGlass from "../assets/images/maxence.png";
import imageWithGlass from "../assets/images/maxence-glasses.png"
import { useState } from "react";


function ClickablePicture() {
    const[image , setImage] = useState(imageWithoutGlass);

    const changeImage = () => {
         image === imageWithoutGlass ? setImage(imageWithGlass) : setImage(imageWithoutGlass);
    }

    return (
        <img src={image} alt="image" onClick={()=> changeImage()}></img>
    );
}
export default ClickablePicture
