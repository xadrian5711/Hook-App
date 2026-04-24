import { useState } from 'react'
import {useToggle} from "../hookd/hooks"
import './App.css'

function ToggleGreetings() {
  const [] = useState();
  let toggle = true;

  function handleClick() {
    console.log("hit the click");
    toggle = !toggle;
  }
  return (
    <>
      <h1> {toggle ? "Hello" : "Goodbye"} Custom Hooks!</h1>
      <button onClick={handleClick} >Toggle Greeting </button>
    </>
  );
}