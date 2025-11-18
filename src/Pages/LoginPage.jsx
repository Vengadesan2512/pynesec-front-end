import React, { use, useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [islogin, setIsLogin] = useState(false);
  const API = "http://localhost:5000/api/login";
  const Navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLogin(true);
    }
  });
 
  const handleLogin = (e) => {
    e.preventDefault();
    const userData = { email, password };
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success === true) {
          localStorage.setItem("token", data.token);
          setIsLogin(true);
          alert("login Successfull");
          setEmail("");
          setPassword("");
        } else {
          alert("invalid");
        }
      })
      .catch((err) => console.log("login falied", err));
  };
  return (
    <div>
      <form onSubmit={handleLogin} className="forms">
        <div>
          <p>{islogin ? "you are logged in" : "Please login"}</p>
          <div className="Inputs">
            <p>Email</p>
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              value={email}
              placeholder="email"
            />
          </div>
          <div className="Inputs">
            <p>Password</p>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="Password"
              placeholder="password"
            />
          </div>
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;
