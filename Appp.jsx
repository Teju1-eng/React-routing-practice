import React from "react";
import "./Appp.css";
import style from './custom.module.css';
function Appp() {
  return (
    <div className="Appp">
      <h2>Welcome!!</h2>
      <h3 className="primary">Style type 1 in React js</h3>
      <h3 style={{color:'red', backgroundColor:"black"}}>Style type 2 in React js</h3>
      <h3 className={style.success}>Style type 2 in React js</h3>
    </div>
  );
}

export default Appp;
