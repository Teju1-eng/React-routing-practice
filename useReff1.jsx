import React, { useRef } from "react";

function UseReff1() {
  const inputRef = useRef(null);

  function handleInput() {
    console.warn("Input value:", inputRef.current.value);
    inputRef.current.focus();
    inputRef.current.style.color="red";
  }

  return (
    <div className="useReff1">
      <h1>useRef in React</h1>
      <input type="text" ref={inputRef} />
      <button onClick={handleInput}>Handle Input</button>
    </div>
  );
}

export default UseReff1;
