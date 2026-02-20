import React, { useState } from "react";
import "./App.css";

function App() {
  const [status, setStatus] = useState("OFF");

  const turnOn = () => {
    setStatus("ON");
  };

  const turnOff = () => {
    setStatus("OFF");
  };

  return (
    <div className="dashboard">

      <header className="header">
        <h1>⚡ ESP8266 LED Control</h1>
        <span className={`badge ${status === "ON" ? "on" : "off"}`}>
          {status}
        </span>
      </header>

      <div className="card control-card">
        <h2>LED Control</h2>

        <div className={`led-indicator ${status === "ON" ? "active" : ""}`}></div>

        <div className="btn-group">
          <button className="btn on-btn" onClick={turnOn}>Turn ON</button>
          <button className="btn off-btn" onClick={turnOff}>Turn OFF</button>
        </div>
      </div>

      <div className="card stats-card">
        <h2>Device Info</h2>
        <p><strong>Board:</strong> ESP8266 NodeMCU</p>
        <p><strong>Pin:</strong> D1 (GPIO5)</p>
        <p><strong>Status:</strong> {status}</p>
      </div>

    </div>
  );
}

export default App;