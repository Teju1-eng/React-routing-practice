import React from "react";

function Arrays1(){
    const students = ["Teju","Sam","Sayu","Gayu","Chaiti"];

    const information = [
        {name:"Teju", email:"teju@hmail.com", Mob: 985656757},
        {name:"Sam", email:"sam243@gmail.com", Mob: 46564756},
        {name:"Tanu", email:"tamu243@gmail.com", Mob: 678964756}
    ]
    return(
        <div className="Arrays1">
            <h1>Handle Arrays with list : )</h1>
            {
                students.map((data) => (
                    <h1>Name is : {data}</h1>
            ))}

            <h1>Student Information table :)</h1>
            <table border="1" cellPadding="10">
                <tr>
                    <th>Name</th><th>Email</th><th>Mobile</th>
                </tr>
                {
                    information.map((info,index)=>(
                        <tr>
                            <td>{info.name}</td>
                            <td>{info.email}</td>
                            <yd>{info.Mob}</yd>
                        </tr>
                    ))}
            </table>
        </div>
    );
}
export default Arrays1;