import { useState } from "react";
function Carousel({ images = [] }) {
  
const [index, setIndex] = useState(0);
  
const total = images.length;
  
if (total === 0) return <p>No hay imágenes</p>; 
const prev = () => setIndex((i) => (i - 1 + total) % total);
  
const next = () => setIndex((i) => (i + 1) % total);
  
return (
    
<div>
      
<button onClick={prev}>Left</button>
      
<img src={images[index]} alt={`Imagen ${index + 1} de ${total}`} width={150} />
      
<button onClick={next}>Right</button>
    
</div>
  
);
}
export default Carousel;
