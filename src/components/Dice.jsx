
import { useState } from "react";

import diceEmpty from "../assets/images/dice-empty.png";
import dice1 from "../assets/images/dice1.png";
import dice2 from "../assets/images/dice2.png";
import dice3 from "../assets/images/dice3.png";
import dice4 from "../assets/images/dice4.png";
import dice5 from "../assets/images/dice5.png";
import dice6 from "../assets/images/dice6.png";

function Dice() {
  const [diceNumber, setDiceNumber] = useState(1);
  const [isRolling, setIsRolling] = useState(false);

  const diceImages = [
    dice1,
    dice2,
    dice3,
    dice4,
    dice5,
    dice6
  ];

  function rollDice() {
    setIsRolling(true);

    setTimeout(() => {
      const randomNumber = Math.floor(Math.random() * 6);

      setDiceNumber(randomNumber);
      setIsRolling(false);
    }, 1000);
  }

  return (
    <div>
      <h2>Dice</h2>

      <img
        src={isRolling ? diceEmpty : diceImages[diceNumber]}
        alt="Dice"
        onClick={rollDice}
        style={{ width: "150px", cursor: "pointer" }}
      />
    </div>
  );
}

export default Dice;
