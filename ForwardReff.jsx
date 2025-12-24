import React, { useRef } from "react";
import ForwardChild from "./ForwardChild";

function ForwardReff() {
  const inputRef = useRef(null);

  const updateInput = () => {
    inputRef.current.focus();
    inputRef.current.value = "Updated using forwardRef";
  };

  return (
    <div className="ForwardReff">
      <h1>Forward Ref in React</h1>
      <ForwardChild ref={inputRef} />
      <button onClick={updateInput}>Update Input Box</button>
    </div>
  );
}

export default ForwardReff;
