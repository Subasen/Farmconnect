// src/components/LoginRegister.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginRegister.css";

const LoginRegister = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [registerForm, setRegisterForm] = useState({
    name: "",
    username: "",
    password: "",
    contact: "",
    address: "",
  });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // First, try to log in the special farmer
      if (username === 'ravi') {
        const response = await fetch("http://localhost:5000/api/farmers/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });
        
        if (response.ok) {
          const user = await response.json();
          alert(`Login successful! Welcome, ${user.name}.`);
          navigate(`/farmer/${user.id}`, { state: { canEdit: true } });
          return;
        }
      }

      // If not the special farmer, try to log in a buyer
      const response = await fetch("http://localhost:5000/api/buyers/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      
      if (response.ok) {
        const user = await response.json();
        alert(`Login successful! Welcome, ${user.name}.`);
        navigate("/explore");
      } else {
        throw new Error("Invalid username or password.");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert(err.message);
      navigate("/explore");
    }
  };

  const handleRegisterChange = (e) => {
    setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/buyers/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerForm),
      });

      if (response.status === 409) {
          throw new Error("Username already taken. Please choose another.");
      }
      if (!response.ok) {
        throw new Error("Registration failed. Please try again.");
      }
      
      const newUser = await response.json();
      alert(`Registration successful! You can now log in with username: ${newUser.username}`);
      setIsLogin(true);
      setRegisterForm({ name: "", username: "", password: "", contact: "", address: "" });
    } catch (err) {
      console.error("Registration error:", err);
      alert(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-toggle">
        <button className={isLogin ? "active" : ""} onClick={() => setIsLogin(true)}>Login</button>
        <button className={!isLogin ? "active" : ""} onClick={() => setIsLogin(false)}>Register</button>
      </div>
      <div className="auth-form-container">
        {isLogin ? (
          <form className="auth-form" onSubmit={handleLogin}>
            <h2>Login</h2>
            <input type="text" name="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
            <input type="password" name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit">Login</button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleRegister}>
            <h2>Register as a Buyer</h2>
            <input type="text" name="name" placeholder="Full Name" value={registerForm.name} onChange={handleRegisterChange} required />
            <input type="text" name="username" placeholder="Username" value={registerForm.username} onChange={handleRegisterChange} required />
            <input type="password" name="password" placeholder="Password" value={registerForm.password} onChange={handleRegisterChange} required />
            <input type="text" name="contact" placeholder="Contact Email" value={registerForm.contact} onChange={handleRegisterChange} required />
            <input type="text" name="address" placeholder="Address (optional)" value={registerForm.address} onChange={handleRegisterChange} />
            <button type="submit">Register</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginRegister;