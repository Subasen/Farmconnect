import React, { useState } from "react";
import "../Pages/Auth.css";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => setIsLogin(!isLogin);

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLogin ? "Login to FarmConnect" : "Register for FarmConnect"}</h2>
        
        <form>
          {!isLogin && (
            <>
              <input type="text" placeholder="Full Name" required />
              <input type="text" placeholder="Location" required />
            </>
          )}

          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <button type="submit">{isLogin ? "Login" : "Register"}</button>
        </form>

        <p className="toggle-link">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span onClick={toggleForm}>
            {isLogin ? "Register here" : "Login here"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
