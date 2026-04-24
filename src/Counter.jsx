import React from "react";
import { useCounter } from "./hookd";

export function Counter() {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <div
      className="counter-card"
      style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px" }}
    >
      <h3>Action Tracker</h3>
      <div style={{ fontSize: "2rem", margin: "10px 0" }}>
        Count: <strong>{count}</strong>
      </div>

      <div className="button-group">
        <button onClick={decrement} style={{ marginRight: "5px" }}>
          -
        </button>
        <button onClick={increment} style={{ marginRight: "5px" }}>
          +
        </button>
        <button onClick={reset} style={{ color: "red" }}>
          Reset
        </button>
      </div>
    </div>
  );
}
