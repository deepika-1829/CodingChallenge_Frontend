import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./api";

function Login() {

  const navigate = useNavigate();

  const [login, setLogin] = useState({
    username: "",
    password: "",
  });

  // Check token
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      navigate("/books");
    }

  }, [navigate]);

  const handleChange = (e) => {

    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {

    try {

      const response = await API.post("/auth/login", login);

      localStorage.setItem("token", response.data);

      alert("Login Successful");

      navigate("/books");

    } catch (error) {

      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-box">

      <h1>Book Login</h1>

      <input
        type="text"
        name="username"
        placeholder="Enter Username"
        value={login.username}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={login.password}
        onChange={handleChange}
      />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;