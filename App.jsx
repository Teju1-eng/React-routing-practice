import React from "react";
import CommonContext from "./CommonContext";
import Main from "./Main";
import UpdateButton from "./UpdateButton";

class App extends React.Component {
  constructor(props) {
    super(props);

    this.updateColor = this.updateColor.bind(this);

    this.state = {
      color: "green",
      updateColor: this.updateColor
    };
  }

  updateColor() {
    this.setState({ color: "red" });
  }

  render() {
    return (
      <CommonContext.Provider value={this.state}>
        <h2>Context API Ex:</h2>
        <Main />
        <UpdateButton />
      </CommonContext.Provider>
    );
  }
}

export default App;
