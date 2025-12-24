import React, { useState, useMemo } from "react"
function MemoR(){
    const [Count, setCount] = useState(0);
    const [item, setItem] = useState(10);

    const MultiCountMemo = useMemo(function MultiCount(){
        console.warn("multiCount")
        return Count * 5
    },[Count])
    return(
        <div className="MemoR">
            <h1>UseMemo in react with a functional Component: </h1>
            <h3>useMemo() is a React Hook that memoizes (caches) the result of a 
                function so that the function does not re-run on every 
                render unless its dependencies change.</h3>
                <h4>Syntax : const memoizedValue = useMemo(() = computeExpensiveValue(a, b), [a, b]);</h4>
            <h2>Count:{Count}</h2>
            <h2>Item:{item}</h2>
            <h2>{MultiCountMemo}</h2>
            <button onClick={()=>setCount(Count + 1)}>Update Count:</button>
            <button onClick={()=>setCount(item * 10)}>Update Item:</button>
        </div>
    );
}
export default MemoR;