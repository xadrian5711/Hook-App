import ToggleGreetings from "./ToggleGreetings";
import { Modal } from "./modal";
import { Counter } from "./Counter";

function App() {
  return (
    <div className="container">
      <ToggleGreetings />
      <hr />
      <Modal />
      <Counter />
    </div>
  );
}

export default App;
