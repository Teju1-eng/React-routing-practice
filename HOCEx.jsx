import React,{useRef, useState} from "react";

function HOCEx(){
    return(
        <div className="HOCEx">
            <h2>HOC- High Order Component</h2>
            <h4>A Higher-Order Component (HOC) is a function that takes a component as input and returns a new component with additional functionality.</h4>
            <HOCRed cmp={Counter} />
        </div>
    );
}
function HOCRed(props)
{
    return <h3 style={{backgroundColor:'red', width: 100}}><props.cmp/></h3>
}
function Counter(){
    const[count, setCount] = useState(0)
    return<div>
            <h3>{count}</h3>
            <button onClick={()=>setCount(count+1)}>Update</button>
        </div>
}
export default HOCEx;