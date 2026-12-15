
import { useState } from "react";

function Carousel({ images }) {
console.log("Images received:", images);
  const [currentIndex, setCurrentIndex] = useState(0);

  function handleNext() {
    setCurrentIndex((previousIndex) =>
      (previousIndex + 1) % images.length
    );
  }

  function handlePrevious() {
    setCurrentIndex((previousIndex) =>
      (previousIndex - 1 + images.length) % images.length
    );
  }

  return (
    <div>
      <h2>Carousel</h2>

      <img
        src={images[currentIndex]}
        alt="Carousel"
        style={{ width: "200px" }}
      />

      <div>
        <button onClick={handlePrevious}>Left</button>
        <button onClick={handleNext}>Right</button>
      </div>
    </div>
  );
}

export default Carousel;
