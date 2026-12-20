import { useState } from "react";

function Carousel({ images }) {
  const [index, setIndex] = useState(0);
  if (images.length === 0) {
    return <p>No images available</p>;
  }

  function showNext() {
    if (index === images.length - 1) {
      setIndex(0);
    } else {
      setIndex(index + 1);
    }
  }

  function showPrevious() {
    if (index === 0) {
      setIndex(images.length - 1);
    } else {
      setIndex(index - 1);
    }
  }

  return (
    <div>
      <img src={images[index]} alt="carousel" />
      <div>
        <button onClick={showPrevious}>Left</button>
        <button onClick={showNext}>Right</button>
      </div>
    </div>
  );
}

export default Carousel;