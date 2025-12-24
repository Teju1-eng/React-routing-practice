import React,{useState} from "react";

function ControlledC(){
    let [val,setVal]=useState("")
    let [item,setItem]=useState("")
    let [item1,setItem1]=useState("")
    return(
        <div className="ControlledC">
            <h1>Controlled Component</h1>
            <h2>In React we can control the input fields using React state is called Controlled Components</h2>
            <input type="text" value={val} onChange={(e)=>setVal(e.target.value)}/>
            <input type="text" value={item} onChange={(e)=>setItem(e.target.value)}/>
            <input type="text" value={item1} onChange={(e)=>setItem1(e.target.value)}/>
            <h3>value: {val}</h3>
            <h3>value: {item}</h3>
            <h3>value: {item1}</h3>
        </div>
    );
}
export default ControlledC;