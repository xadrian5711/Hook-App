import { useState } from "react";
export function useToggle() {
  const [isOn, setIsOn] = useState(false);
  function handleToggle() {
    setIsOn(!isOn);
  }
  return [isOn, handleToggle];
}

export function useCounter() {
  const [count, setCountValue] = useState(0);

  const increment = () => setCountValue(count + 1);
  const decrement = () => setCountValue(count - 1);

  return { count, increment, decrement };
}
