import ToggleGrettings from "./ToggleGrettings";
import { Modal } from "./modal";
import { Counter } from "./Counter";
import "./App.css";

function App() {
  return (
    <div className="container">
      <ToggleGrettings />
      <hr />
      <Modal />
      <Counter />
    </div>
  );
}

export default App;
