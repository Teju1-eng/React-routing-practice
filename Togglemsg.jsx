import React from 'react';

class Togglemsg extends React.Component {
  constructor(props) {
    super(props);
    this.state = { isVisible: true };
  }

  toggle = () => {
    this.setState({ isVisible: !this.state.isVisible });
  };

  render() {
    const { isVisible } = this.state;
    return (
      <>
        <h1 style={{ textAlign: "center" }}>This is a setState Example:</h1>

        <button onClick={this.toggle}>
          {isVisible ? "Hide Messages" : "Show Messages"}
        </button>

        {isVisible && <p>This is a toggled msg!</p>}
      </>
    );
  }
}

export default Togglemsg;
