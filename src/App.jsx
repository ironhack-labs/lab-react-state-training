import "./App.css";
import LikeButton from "./components/likebutton";
import Counter from "./components/counter";
import ClickablePicture from "./components/ClickablePicture"; 
import Dice from "./components/dice";
import Discobutton from "./components/discobutton";
function App() {
  return (
    <div className="App">
      <h1> hola mundo</h1>
      <LikeButton/>
      <Counter/>
      <ClickablePicture/>
      <Dice/>
      <Discobutton/>
    </div>
  );
}

export default App;
