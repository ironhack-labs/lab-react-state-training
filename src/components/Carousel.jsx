import { useState } from "react";

function Carousel({images}) {

    const [index ,setIndex] = useState(0);
    const startIndex = 0;
    const lastIndex = images.length - 1;
    return (
        <div className="carousel">
        <button className="btn"  onClick={()=> setIndex(prev => prev > startIndex ? --prev : prev = lastIndex)}>left</button>
            <img src={images[index]} alt="image"></img>
        <button  className="btn" onClick={()=> setIndex(prev => prev < lastIndex ? ++prev : prev = startIndex)}>Right</button>
        </div>
        
    );
}
export default Carousel;
