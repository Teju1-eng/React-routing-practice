import React, {useState} from "react";
function API2(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    function saveUser()
    {
        console.warn({name, email, mobile});
        let data={name, email, mobile}
        fetch("http://localhost:5174",{
            method: 'POST',
            headers: {
                'Accept' : 'application/json',
                'Content type': 'application/json'
            },
            body:JSON.stringify(data)
        }).then((result)=>{
            console.warn("result", result)
        })

    }
    return(
        <div className="API2">
            <h1>API For Post Method in React:</h1>
            <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}} name="Name"/> <br/> <br/>
            <input type="text" value={email} onChange={(e)=>{setEmail(e.target.value)}} name="Email"/> <br/> <br/>
            <input type="text" value={mobile} onChange={(e)=>{setMobile(e.target.value)}} name="Mobile"/> <br/> <br/>
            <button type="button" onClick={saveUser}>Save New User</button>
        </div>
    );
}
export default API2;