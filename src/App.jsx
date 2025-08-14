import React from "react";
import Todo from "./components/Todo";
import Accueil from "./Accueil";
import { Routes, Route } from "react-router-dom";

function App() {

  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/todo" element={<Todo />} />
    </Routes>
  );
}

export default App;
