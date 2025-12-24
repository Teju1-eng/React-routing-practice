import React,{createRef} from "react";

class Reff extends React.Component{
    constructor()
    {
        super();
        this.inputRef = createRef();
    }
    componentDidMount()
    {
        console.warn(this.inputRef.current.value="1000")
    }
    render()
    {
        return(
            <div className="Reff">
                <h1>Ref in React :</h1>
                <input type="text" ref={this.inputRef}/>
            </div>
        );
    }
}
export default Reff;