import React, { Component } from "react";

class App extends Component {
  // Initialize state
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  // Function to increment count
  handleIncrement = () => {
    this.setState({ count: this.state.count + 1 });
  };

  // Function to decrement count
  handleDecrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    const { count } = this.state;

    return (
      <div style={styles.container}>
        <h1>Count: {count}</h1>
        <div>
          <button style={styles.button} onClick={this.handleIncrement}>
            Increment
          </button>
          <button style={styles.button} onClick={this.handleDecrement}>
            Decrement
          </button>
        </div>
      </div>
    );
  }
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial, sans-serif",
  },
  button: {
    margin: "10px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default App;
