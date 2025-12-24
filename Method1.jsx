import React from "react";
class Method1 extends React.Component{
    constructor()
    {
        super();

        console.warn("constructor")
    }
    componentDidMount()
    {
        console.warn("componentDidMount")
    }
    render()
    {
        console.warn("render")
        return(
            <div className="Method1">
                <h1>This is a componentDidMount() method in react : </h1>
                <h2>Runs Once when component mounts</h2>
                <h3>Ex: use for API calls</h3>
            </div>
        );
    }
}
export default Method1;