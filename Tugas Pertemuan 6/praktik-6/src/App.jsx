// src/App.jsx
import React from "react";
import "./App.css";

import LifecycleDemo from "./LifecycleDemo.jsx";
import DataFetchingDemo from "./DataFetchingDemo.jsx";
import EffectDependenciesDemo from "./EffectDependenciesDemo.jsx";

function App() {
  return (
    <div className="App">
      <div className="App-content">
        <h1>Praktik useEffect dan Lifecycle - Pertemuan 6</h1>
        <div className="demo-section">
          <LifecycleDemo />
        </div>
        <div className="demo-section">
          <DataFetchingDemo />
        </div>
        <div className="demo-section">
          <EffectDependenciesDemo />
        </div>
      </div>
    </div>
  );
}

export default App;
