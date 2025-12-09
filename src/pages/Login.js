import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import "../style.css";

function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const submit = async () => {
    const res = await api.post("/users/login", data);

    if (res.data.message === "Invalid Credentials") {
      alert("Wrong email or password");
      return;
    }

    alert("Login Successful");
    navigate("/notes"); // Go to notes list
  };

  return (
    <div className="container">
      <h2>Login</h2>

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

      <button onClick={submit}>Login</button>

      <p style={{ textAlign: "center", marginTop: "15px" }}>
        Don’t have an account? <a href="/register">Register</a>
      </p>
    </div>
  );
}

export default Login;
