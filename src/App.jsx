import "./App.css";
import LikeButton from "./components/likebutton";
import Counter from "./components/counter";
import ClickablePicture from "./components/ClickablePicture"; 
import Dice from "./components/dice";
import Discobutton from "./components/discobutton";
import Carousel from "./components/carousel";
function App() {
  return (
    <div className="App">
      <h1> hola mundo</h1>
      <LikeButton/>
      <Counter/>
      <ClickablePicture/>
      <Dice/>
      <Discobutton/>
      <Carousel
    images={[
  "https://picsum.photos/id/10/300/300",
  "https://picsum.photos/id/20/300/300",
  "https://picsum.photos/id/30/300/300",
  "https://picsum.photos/id/40/300/300",
]}
/>
    </div>
  );
}

export default App;
