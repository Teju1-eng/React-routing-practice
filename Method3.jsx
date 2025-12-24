import React from "react";

class Method3 extends React.Component {
    constructor() {
        super();
        this.state = { count: 0 };
        console.warn("constructor");
    }

    shouldComponentUpdate(nextProps, nextState) {
        console.warn("shouldComponentUpdate");
        
        // Example logic: allow re-render only when count < 5
        if (nextState.count < 5) {
            return true;   // Allow re-render
        } else {
            return false;  // Stop updating (block render)
        }
    }

    componentDidUpdate() {
        console.warn("componentDidUpdate");
    }

    render() {
        console.warn("render");

        return (
            <div>
                <h1>shouldComponentUpdate() Example</h1>
                <h2>React class components that determines whether a component 
                    should re-render or not. It runs before render() and returns 
                    either true (allow re-render) or false (skip re-render). 
                    This method is used to improve performance by preventing unnecessary renders.</h2>
                    <h3>Ex: used to optimize performance by stopping unnecessary re-renders.</h3>
                <h2>Count: {this.state.count}</h2>

                <button onClick={() => this.setState({ count: this.state.count + 1 })}>
                    Update Count
                </button>
            </div>
        );
    }
}

export default Method3;
