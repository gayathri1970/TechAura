import React, { useState } from "react";

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      onLogin("admin");
    } else {
      
      const staffList = JSON.parse(localStorage.getItem("staffList")) || [];
      const found = staffList.find((s) => s.name === username && s.password === password);
      if (found) {
  localStorage.setItem("username", username); 
  onLogin("staff");
}

      else alert("Invalid credentials!");
    }
  };

  return (
    <div className="login-container">
      <h2>TechAura IT Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginPage;
