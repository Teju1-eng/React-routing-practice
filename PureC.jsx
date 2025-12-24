import React,{PureComponent} from "react";

class PureC extends PureComponent{
    constructor()
    {
        super();
        this.state={
        Count : 1
        }
    }
   render()
   {
    console.warn("check-rerending")
     return(
        <div className="PureC">
            <h1>Pure Component ex on class with state: {this.state.Count}</h1>
            <button 
            onClick={()=>this.setState({Count:this.state.Count+1})}>
            Update Count
            </button>
        </div>
    );
   }
}
export default PureC;