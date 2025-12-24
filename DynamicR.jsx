import React from "react";
//import { BrowserRouter as Router, Link, Route } from "react-router-dom";

function DynamicR(){
    let users = [
        {id : 1, name: "Tejaswini", email: "tejuaher188"},
        {id : 2, name: "Unnati", email: "unnna244"},
        {id : 3, name: "Sayali", email: "sayali467a"},
        {id : 4, name: "Bhagii", email: "Bhagii465"},
        {id : 5, name: "Gayatri", email: "gayatri4656"},
    ]
    return(
        <div className="DynamicR">
            <h1>Dynamic Routing : </h1>
            <h4>Dynamic routing allows you to pass values in the URL and read them inside a component.</h4>
            {
                users.map((item)=>
                   // <div><Link to={"/user/"+item.id}><h4>{item.name}</h4></Link></div>)
                <div><a href={"/user/"+item.id}><h4>{item.name}</h4></a></div>)
            }
        </div>
    );
}
export default DynamicR;