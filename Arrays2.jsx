import React from "react";

function Arrays2(){
    const College=["KRA","SKH","JKV"];

    return(
        <div className="Arrays2">
            <h1>Rendering a List Using .map()</h1>
            <ul>
                {College.map((items,index) =>(
                    <li key={index}>{items}</li>
                ))}
            </ul>
        </div>
    );
}
export default Arrays2; 