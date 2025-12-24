import React, {useRef} from "react";

function UncontrolledC1() {
  const emailRef = useRef();
  const passwordRef = useRef();

  const handleLogin = () => {
    console.log(emailRef.current.value);
    console.log(passwordRef.current.value);
  };

  return (
    <>
      <input type="email" ref={emailRef} placeholder="Email" /><br/><br/>
      <input type="password" ref={passwordRef} placeholder="Password" /><br/> <br/>
      <button onClick={handleLogin}>Login</button>
    </>
  );
}
export default UncontrolledC1;
