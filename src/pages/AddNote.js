import React, { useState } from "react";
import api from "../api";
import "../style.css";

function AddNote() {
  const [note, setNote] = useState({
    title: "",
    description: "",
    fileUrl: "",
    uploadedBy: "",
    subject: ""
  });

  const submit = async () => {
    await api.post("/notes/add", note);
    alert("Note Added!");
  };

  return (
    <div className="container">
      <h2>Add New Note</h2>

      <input placeholder="Title" onChange={e=>setNote({...note, title:e.target.value})}/>
      <input placeholder="Description" onChange={e=>setNote({...note, description:e.target.value})}/>
      <input placeholder="File URL" onChange={e=>setNote({...note, fileUrl:e.target.value})}/>
      <input placeholder="Uploaded By" onChange={e=>setNote({...note, uploadedBy:e.target.value})}/>
      <input placeholder="Subject" onChange={e=>setNote({...note, subject:e.target.value})}/>

      <button onClick={submit}>Add Note</button>
    </div>
  );
}

export default AddNote;
