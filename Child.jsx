// Child.jsx
export default function Child({ onSendData }) {
  const sendData = () => {
    onSendData("Hello Parent!");
  };

  return (
    <button onClick={sendData}>Send to Parent</button>
  );
}
