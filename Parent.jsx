// Parent.jsx
import Child from "./Child";
import { useState } from "react";

export default function Parent() {
  const [message, setMessage] = useState("");

  const handleDataFromChild = (data) => {
    setMessage(data);
  };

  return (
    <div>
      <h2>Message from Child: {message}</h2>
      <Child onSendData={handleDataFromChild} />
    </div>
  );
}
