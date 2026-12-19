import { useState } from "react";
import maxence from "../assets/images/maxence.png";
import maxenceglasses from "../assets/images/maxence-glasses.png";

function ClickablePicture(){
    const [whiteglases, setWithglasees] = useState (false)
    const toggle = () => setWithglasees((prev)=> !prev);
    return(
        <img src={whiteglases ?maxenceglasses: maxence} 
        alt="Maxence"
        onClick={toggle} />
        
    )
    
}
export default ClickablePicture