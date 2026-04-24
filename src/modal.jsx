import React from "react";
import { useToggle } from "./hookd";

export function Modal() {
  const [isOpen, toggleModal] = useToggle();

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem" }}>
      <button onClick={toggleModal}>
        {isOpen ? "Close Modal" : "Open Modal"}
      </button>

      {isOpen && (
        <div className="modal-content">
          <p>I am a toggleable modal!</p>
        </div>
      )}
    </div>
  );
}
