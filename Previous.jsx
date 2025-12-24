import React,{useState} from "react";

function Previous(){
    const [count, setCount] = useState(1);
    function updateCounter()
    {
        let rand=(Math.floor(Math.random()*10))
        setCount(rand);
    }
    return(
        <div>
            <h2>Previous State in the Functional Component:</h2>
            <h4>In React, “previous state” means using the old state value to calculate the new state.</h4>
            <h5>Used : Because state updates are asynchronous, using previous state ensures we always calculate the new state from the most recent value.</h5>
            <h5>Use previous state when:
                <ol>
                <li>Incrementing/decrementing numbers</li>
                <li>Toggling values</li>
                <li>Updating objects or arrays</li>
                <li>Multiple state updates in one function</li>
                </ol>
            </h5>
            <h3>{count}</h3>
            <button onClick={updateCounter}>Click me to Update..</button>
        </div>
    )
}
export default Previous;