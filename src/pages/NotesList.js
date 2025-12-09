import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "../style.css";

function NotesList() {
  const [notes, setNotes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/notes").then((res) => setNotes(res.data));
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>All Notes</h2>

      <button
        style={{ width: "200px", margin: "20px auto", display: "block" }}
        onClick={() => navigate("/add-note")}
      >
        Add New Note
      </button>

      {notes.map((n) => (
        <div className="note-card" key={n._id}>
          <h3>{n.title}</h3>
          <p>{n.description}</p>
          <p><b>Subject:</b> {n.subject}</p>
          <a href={n.fileUrl} target="_blank" rel="noreferrer">Download</a>
        </div>
      ))}
    </div>
  );
}

export default NotesList;
