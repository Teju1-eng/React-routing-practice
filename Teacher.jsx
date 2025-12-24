import React from "react";

export default class Teacher extends React.Component{
    render()
    {
        return(                     
            <div>Teacher 
                {this.props.tagline}
                {this.props.name}
            <h3>{this.props.email}</h3>
            </div>
        );
    }
}