import { useState } from "react";
import PreviousChild from "./PreviousChild";

function PreviousPs() {
  const [count, setCount] = useState(0);

  return (
    <div className="PreviousPs">
      <h1>Previous props:</h1>

      <h5>We need previous props to:</h5>
      <ol>
        <li>Compare old vs new props</li>
        <li>Trigger logic only when a prop changes</li>
        <li>Animate on change</li>
        <li>Call APIs conditionally</li>
        <li>Replace componentDidUpdate</li>
      </ol>

      <PreviousChild count={count} />

      <button onClick={() => setCount(Math.floor(Math.random() * 10))}>
        Update Counter
      </button>
    </div>
  );
}

export default PreviousPs;
