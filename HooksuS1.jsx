import React,{useState} from "react";

function HooksuS1(){
    const[data, setData] = useState("Hooks in React :")
    return(
        <div className="Hookss">
            <h1>Hooks with useState : </h1>
            <h2>{data}</h2>
            <button onClick={()=>setData("Hooks")}>Update Data</button>
        </div>
    );
}
export default HooksuS1;
