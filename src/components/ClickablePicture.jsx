import { useState } from "react";
import maxence from "../assets/images/maxence.png"
import maxenceGlasses from "../assets/images/maxence-glasses.png"

function ClickablePicture
()
{
	const [glassesOn, glassesStatus] = useState(false);

	const click = 
	() => 
	{
		glassesStatus(!glassesOn);
	}

	return (
	
		<img src={glassesOn ? maxenceGlasses : maxence} alt="An image of Maxence" onClick={click}	/>
	);
}

export default ClickablePicture
