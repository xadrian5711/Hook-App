import { useToggle } from "./hookd";
import "./App.css";

function ToggleGrettings() {
  const [isHello, handleToggle] = useToggle();

  return (
    <>
      <div className="card">
        <h1>{isHello ? "hello" : "goodbye"} custom hook here</h1>
        <button onClick={handleToggle}>toggle greeting</button>
      </div>
    </>
  );
}
export default ToggleGrettings;
