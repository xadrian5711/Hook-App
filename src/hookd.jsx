import { useState } from "react";

export function useToggle() {
  const [isOn, setIsOn] = useState(false);
  function handleToggle() {
    setIsOn(!isOn);
  }
  return [isOn, handleToggle];
}

export function useCounter(initialValue = 0) {
  const [count, setCountValue] = useState(initialValue);

  const increment = () => setCountValue(count + 1);
  const decrement = () => setCountValue(count - 1);
  const reset = () => setCountValue(initialValue);

  return { count, increment, decrement, reset };
}
