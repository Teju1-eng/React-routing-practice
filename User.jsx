import React from "react";
class User extends React.Component{
    constructor()
    {
        super();
        this.state={
            data:"Tejaswini"
        }
    }
    render()
    {
        return(
            <h1>Hello, This is class component Constructor life cycle methods : {this.state.data}</h1>

        );
    }
}
export default User;