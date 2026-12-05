import React, { useState } from "react";

const Register = () => {
  const [f, setF] = useState({ userName: "", firstName: "", lastName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch("/djangoapp/register", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f),
    });
    const json = await res.json();
    if (json.status === "Authenticated") {
      sessionStorage.setItem("username", json.userName);
      window.location.href = "/";
    } else {
      setError(json.error || "Registration failed");
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, margin: "2rem auto", display: "grid", gap: 12 }}>
      <h2>Sign up</h2>
      {error && <p role="alert">{error}</p>}
      <input placeholder="Username" value={f.userName} onChange={set("userName")} required />
      <input placeholder="First Name" value={f.firstName} onChange={set("firstName")} required />
      <input placeholder="Last Name" value={f.lastName} onChange={set("lastName")} required />
      <input type="email" placeholder="Email" value={f.email} onChange={set("email")} required />
      <input type="password" placeholder="Password" value={f.password} onChange={set("password")} required />
      <button type="submit">Register</button>
    </form>
  );
};

export default Register;
