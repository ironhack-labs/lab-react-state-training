import { useState } from "react";

function LikeButton
()
{
	const [likes, giveLike] = useState(0);

	return (

		<button onClick={() => giveLike(likes + 1)}> {likes} Likes </button>
	);
}

export default LikeButton;
