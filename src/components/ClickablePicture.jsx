import MaxenceOne from "../assets/images/maxence-glasses.png";
import MaxenceTwo from "../assets/images/maxence.png";
import { useState } from "react";

function ClickablePicture (){
const [ picture, setPicture] = useState (MaxenceOne);

const changePicture =() =>{
    picture === MaxenceOne ? setPicture (MaxenceTwo) : setPicture (MaxenceOne);
}
return(
    <img src={picture} onClick={changePicture} />
)
}

export default ClickablePicture;