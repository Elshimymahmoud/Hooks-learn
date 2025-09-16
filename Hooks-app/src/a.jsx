import React, { useState } from "react";
import B from "./B";
import "./App.css";

export default function A() {
  const [them, setThem] = useState("light");

  return (
    <div className={them}>
      <label>
        <input
          type="checkbox"
          checked={them === "dark"}
          onChange={(e) => setThem(e.target.checked ? "dark" : "light")}
        />
        Toggle Dark Mode
      </label>

      <p>{them} mode</p>

      <B />
    </div>
  );
}
