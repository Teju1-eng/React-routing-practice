import React,{useEffect, useState} from "react";

function HooksuE(){
    const[count, setCount]= useState(0)
    useEffect(() => {
        console.warn("useEffect")
    },[])
    return(
        <div>
            <h2>useEffect in React:{count}</h2>
            <button onClick={()=>setCount(count+1)}>Update Counter</button>
        </div>
    );
}
export default HooksuE;