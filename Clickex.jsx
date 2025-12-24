import React from "react";
function Clickex(){
    function handleClick(){
        alert("Button Clicked!");
    }
    return(
        <button onClick={handleClick} style={{textAlign: "center"}}>
            Click Me
        </button>
    );
}
export default Clickex;