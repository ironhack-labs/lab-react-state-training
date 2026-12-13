import { useState } from "react";
import diceEmpty from "../assets/images/dice-empty.png";
import dice1 from "../assets/images/dice1.png"
import dice2 from "../assets/images/dice2.png" 
import dice3 from "../assets/images/dice3.png" 
import dice4 from "../assets/images/dice4.png"
import dice5 from "../assets/images/dice5.png"
import dice6 from "../assets/images/dice6.png"

function Dice
()
{
	const diceFaces = [dice1, dice2, dice3, dice4, dice5, dice6, diceEmpty];

	const diceRng =
	() =>
	{
		const randomFace = Math.floor(Math.random() * (diceFaces.length - 1));
		return diceFaces[randomFace];
	};

	const [dice, setDice] = useState(diceRng());

	const diceRoll =
	() =>
	{
		setDice(diceEmpty);

		setTimeout(() =>
		{
			setDice(diceRng());
		}, 1000);
	};

	return (
		
		<img className="dice" src={dice} alt="A dice" onClick={diceRoll} />
	);
}

export default Dice;
