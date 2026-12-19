import { useState } from "react";
import diceempty from "../assets/images/dice-empty.png"
import dice1 from "../assets/images/dice1.png";
import dice2 from "../assets/images/dice2.png";
import dice3 from "../assets/images/dice3.png";
import dice4 from "../assets/images/dice4.png";
import dice5 from "../assets/images/dice5.png";
import dice6 from "../assets/images/dice6.png";
function Dice (){
    const imagenes =[dice1,dice2,dice3,dice4,dice5,dice6]
    const [dice, setDice] = useState (imagenes[Math.floor(Math.random()*imagenes.length)])
    const handleClick =()=>{setDice(diceempty)
        setTimeout(()=>
            {setDice(imagenes[Math.floor(Math.random()*imagenes.length)])
    },1000)
}
return(
    <img src={dice} 
    alt="Dado"
    onClick={handleClick}
    style={{cursor: "pointer", width:120}} />
)
}
export default Dice;