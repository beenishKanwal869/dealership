import React, { useState } from "react";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch("/djangoapp/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, password }),
    });
    const json = await res.json();
    if (json.status === "Authenticated") {
      sessionStorage.setItem("username", json.userName);
      window.location.href = "/";
    } else {
      setError("Wrong username or password.");
    }
  };

  return (
    <form className="stack" onSubmit={submit}>
      <h2>Login</h2>
      {error && <p role="alert">{error}</p>}
      <input placeholder="Username" value={userName} onChange={(e) => setUserName(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button className="primary" type="submit">Login</button>
    </form>
  );
};

export default Login;
