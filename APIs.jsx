import React,{useEffect, useState} from "react";

function APIs(){
    const [data, setData] = useState([])
    useEffect(()=>{
        fetch("http://localhost:5173/").then((result)=>{
        result.JSON().then((resp)=>{
            //console.warn("result",resp);
            setData(resp)
        })
    })
    },[])
    console.warn(data)
    return(
        <div className="APIs">
            <h2>API - Application Programming Interface</h2>
            <h3> 1. Get API Calls...</h3>
            <table border="1">
                <tr>
                    <td>ID</td>
                    <td>Name</td>
                    <td>Email</td>
                    <td>Mobile </td>
                </tr>
                {
                    data.map((item)=>
                    <tr>
                        <td>{item.userId}</td>
                        <td>{item.userName}</td>
                        <td>{item.userEmail}</td>
                        <td>{item.userMobile}</td>
                    </tr>
                    )
                }
            </table>
        </div>
    )
}
export default APIs;