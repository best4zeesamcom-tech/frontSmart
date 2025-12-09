import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import NotesList from "./pages/NotesList";
import AddNote from "./pages/AddNote";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />  
        <Route path="/register" element={<Register />} />
        <Route path="/notes" element={<NotesList />} />
        <Route path="/add-note" element={<AddNote />} />
      </Routes>
    </Router>
  );
}

export default App;
