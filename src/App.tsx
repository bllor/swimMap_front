import React from "react";
import { Route, Routes } from "react-router-dom";
import Main from "./screens/Main/main";
import Map from "./screens/Map/Map";

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/map" element={<Map />} />
      </Routes>
    </div>
  );
}

export default App;
