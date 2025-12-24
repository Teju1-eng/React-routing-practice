import React from "react";

class PureCP extends React.PureComponent {
  render() {
    console.log("Rendering MyPureComponent");
    return <div>{this.props.name}
    <h1>Pure Component in Props: </h1>
    </div>;
  }
}

export default PureCP;  // <-- You need this
