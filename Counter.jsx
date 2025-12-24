import { useState } from "react";

function Counter(){
    const [count, setCount] = useState(0);
    return (
        <>
            <h1 align="center">This is useState Example:</h1>
            <h2>Count:{count}</h2>
            <button onClick={()=> setCount(count+1)}>Increases</button>
            <h2>Count:{count}</h2>
            <button onClick={()=> setCount(count-1)}>Decreases</button>
        </>
    );
}
export default Counter;