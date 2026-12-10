import "./App.css";
import ClickablePicture from "./components/ClickablePicture";
import Counter from "./components/Counter";
import Dice from "./components/Dice";
import LikeButton from "./components/LikeButton";
import Carousel from "./components/Carousel";

function App() {
  return (
    <div className="App">
      <LikeButton />
      <Counter />
      <ClickablePicture />
      <Dice />
      <Carousel
        images={[
          "https://randomuser.me/api/portraits/women/1.jpg",
          "https://randomuser.me/api/portraits/men/1.jpg",
          "https://randomuser.me/api/portraits/women/2.jpg",
          "https://randomuser.me/api/portraits/men/2.jpg"
        ]}
      /> 
    
    </div>
  );
}

export default App;
