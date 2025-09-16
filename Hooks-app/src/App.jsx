import { createContext, useState } from "react";
import UseEfffect from "./hooks/useeffect";
import A from "./a";
import "./App.css"; // نستورد ملف الستايل

function App() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState(false);
  const Theme = createContext(null);
  const [name, setName] = useState({
    fname: "",
    lname: "",
  });

  const handelr = () => {
    setCount(count + 1);
    setColor(!color);
  };

  return (
    <div className="container">
      {/* Counter Section */}
      <div className="card">
        <h1 className="title">Modern Counter</h1>
        <button onClick={handelr} className="btn">
          Increment
        </button>
        <span className={`count ${color ? "red" : "green"}`}>{count}</span>
      </div>

      {/* Input Section */}
      <div className="card">
        <h2 className="subtitle">Enter your name</h2>
        <input
          type="text"
          value={name.fname}
          onChange={(e) => setName({ ...name, fname: e.target.value })}
          placeholder="First name..."
          className="input"
        />
        <h1 className="result">
          Your first name is: <span>{name.fname}</span>
        </h1>
      </div>

      {/* Hook Component */}
      <div className="card">
        <UseEfffect />
      </div>

      {/* Context Provider */}
      <Theme.Provider value="dark">
        <div className="card">
          <A />
        </div>
      </Theme.Provider>
    </div>
  );
}

export default App;
