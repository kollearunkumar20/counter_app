import React, { useState } from "react";

function App() {
  // Initialize count state to 0
  const [count, setCount] = useState(0);

  // Function to increment count
  const handleIncrement = () => {
    setCount(count + 1);
  };

  // Function to decrement count
  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <div style={styles.container}>
      <h1>Count: {count}</h1>
      <div>
        <button style={styles.button} onClick={handleIncrement}>
          Increment
        </button>
        <button style={styles.button} onClick={handleDecrement}>
          Decrement
        </button>
      </div>
    </div>
  );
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
