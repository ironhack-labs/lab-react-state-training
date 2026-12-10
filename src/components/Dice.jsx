import { useState } from "react"
import diceEmpty from "../assets/images/dice-empty.png"
import dice1 from "../assets/images/dice1.png"
import dice2 from "../assets/images/dice2.png"
import dice3 from "../assets/images/dice3.png"
import dice4 from "../assets/images/dice4.png"
import dice5 from "../assets/images/dice5.png"
import dice6 from "../assets/images/dice6.png"


function Dice() {
    const sidesOfDice = [diceEmpty,dice1, dice2, dice3, dice4, dice5, dice6];
    const randomIndex = () => Math.floor(Math.random() * 6) + 1 ;

    const [side, setSide] = useState(sidesOfDice[randomIndex()]);

    const getRandomSide = () => {
        setTimeout(()=>{
            setSide(sidesOfDice[randomIndex()]);
        }, 1000);
        setSide(sidesOfDice[0]);
    }

    return (
        <img src={side} alt="dice image" className="diceImage" onClick={() => getRandomSide()}></img>
    );
}
export default Dice;
