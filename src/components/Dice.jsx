import {useState} from 'react'
import side0 from "../assets/images/dice-empty.png"
import side1 from "../assets/images/dice1.png"
import side2 from "../assets/images/dice2.png"
import side3 from "../assets/images/dice3.png"
import side4 from "../assets/images/dice4.png"
import side5 from "../assets/images/dice5.png"
import side6 from "../assets/images/dice6.png"

 const diceSides = [side1, side2, side3, side4, side5, side6]

export default function Dice() {
    const [dice, setDice] = useState(side3)

    const rollDice = () => {
        setDice(side0)

        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * 6)
            setDice(diceSides[randomIndex])
        }, 1000)
    }

  return (
<img src={dice} onClick={rollDice}
/>
  )
}
