import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "../style.css";

function Register() {
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const submit = async () => {
    await api.post("/users/register", data);
    alert("Registered Successfully");
    navigate("/"); // Go back to Login
  };

  return (
    <div className="container">
      <h2>Create Account</h2>

      <input
        placeholder="Full Name"
        onChange={(e) =>
          setData({ ...data, name: e.target.value })
        }
      />

      <input
        placeholder="Email"
        type="email"
        onChange={(e) =>
          setData({ ...data, email: e.target.value })
        }
      />

      <input
        placeholder="Password"
        type="password"
        onChange={(e) =>
          setData({ ...data, password: e.target.value })
        }
      />

      <button onClick={submit}>Register</button>

      <p style={{ textAlign: "center", marginTop: "15px" }}>
        Already have an account? <a href="/">Login</a>
      </p>
    </div>
  );
}

export default Register;
