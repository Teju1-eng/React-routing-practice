import React from 'react';

class Method4 extends React.Component {
  state = { seconds: 0 };

  componentDidMount() {
    // Start a timer when the component mounts
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({ seconds: prevState.seconds + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clear the timer before the component is removed
    clearInterval(this.intervalId);
    console.log('Timer stopped and component unmounted');
  }

  render() {
    return <div>Seconds elapsed: {this.state.seconds}</div>;
  }
}

// Usage example: toggle the Timer component
class App extends React.Component {
  state = { showTimer: true };

  toggleTimer = () => {
    this.setState((prev) => ({ showTimer: !prev.showTimer }));
  };

  render() {
    return (
      <div>
        <h2>Type: Lifecycle method in class components.

Purpose: Runs just before a component is removed (unmounted) from the DOM.

Use case: Clean up anything that could cause memory leaks or unexpected behavior after the component is gone.</h2>
        <button onClick={this.toggleTimer}>
          {this.state.showTimer ? 'Stop Timer' : 'Start Timer'}
        </button>
        {this.state.showTimer && <Timer />}
      </div>
    );
  }
}

export default Method4;
