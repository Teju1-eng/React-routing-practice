import { useState } from "react";

function Form(){
    const [name,setName] = useState("");
    const [tnc,setTnc] = useState(false);
    const [interest,setInterest] = useState("");
    function getFormData(e)
    {
        console.warn(name,tnc,interest)
        e.preventDefault()
    }
    return(
        <div className="Form">
            <h1>Application Form :</h1>
            <form onSubmit={getFormData}>
                <input type="text" placeholder="Enter Name:" value={name} onChange={(e)=>setName(e.target.value)}></input><br></br><br></br>
                <input type="text" placeholder="Enter Email" onChange={(e)=>setInterest(e.target.value)}></input><br></br><br></br>
                <select onChange={(e)=>setInterest(e.target.value)}>
                    <option>Select Course :</option>
                    <option>Software Developer</option>
                    <option>Software Testing</option>
                    <option>Java Full Stack</option>
                    <option>Data Science</option>
                    <option>My SQL Developer</option>
                </select><br></br><br></br>
                <input type="checkbox" onChange={(e)=>setTnc(e.target.checked)}></input><span>Accept Terms and Conditions</span>
                <br></br><br></br>
                <button type="submit">Submit</button><br></br><br></br>
                <button>Clear</button>
            </form>
        </div>
    );
}
export default Form;