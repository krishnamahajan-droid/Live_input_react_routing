import { useState } from "react";

function App() {

  const [name, setName] = useState("");

  return (
    <div>
      <h1>Live Input</h1>

      
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />

      
      <h2>Your Name: {name}</h2>
    </div>
  );
}

export default App;