import "./App.css";
import LikeButton from "./components/likebutton";
import Counter from "./components/counter";
import ClickablePicture from "./components/ClickablePicture"; 
import Dice from "./components/dice";
function App() {
  return (
    <div className="App">
      <h1> hola mundo</h1>
      <LikeButton/>
      <Counter/>
      <ClickablePicture/>
      <Dice/>
    </div>
  );
}

export default App;
