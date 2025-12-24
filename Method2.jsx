import React from "react";
class Method2 extends React.Component{
    constructor()
    {
        super();
        this.state = {count:0};
        console.warn("constructor");
    }
    componentDidUpdate(prevProps,prevState){
        console.warn("componentDidUpdate");
        if (prevState.count !== this.state.count) {
            console.warn("Count Updated:", this.state.count);
        }
    }
    render() {
        console.warn("render");

        return (
            <div className="MethodUpdate">
                <h1>This is componentDidUpdate() method in React:</h1>
                <h2>Runs after every update (state/props change)</h2>
                <h3>Ex: Useful for API calls when data changes</h3>

                <h2>Count: {this.state.count}</h2>
                <button onClick={() => this.setState({ count: this.state.count + 1 })}>
                    Update Count
                </button>
            </div>
        );
    }
}

export default Method2;