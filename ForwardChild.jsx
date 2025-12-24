import React, { forwardRef } from "react";

const ForwardChild = forwardRef((props, ref) => {
  return (
    <div className="ForwardChild">
      <h2>Child Component</h2>
      <input type="text" ref={ref} />
    </div>
  );
});

export default ForwardChild;
