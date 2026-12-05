import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Dealers from "./components/Dealers/Dealers";
import Dealer from "./components/Dealer/Dealer";
import PostReview from "./components/Dealer/PostReview";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";

const Header = () => {
  const user = sessionStorage.getItem("username");
  const logout = async () => {
    await fetch("/djangoapp/logout");
    sessionStorage.clear();
    window.location.href = "/";
  };
  return (
    <nav>
      <Link to="/">Home</Link>
      <a href="/about/">About Us</a>
      <a href="/contact/">Contact Us</a>
      <div className="right">
        {user ? (<><span>{user}</span><button onClick={logout}>Logout</button></>)
              : (<><Link to="/login">Login</Link><Link to="/register">Register</Link></>)}
      </div>
    </nav>
  );
};

const App = () => (
  <>
    <Header />
    <main>
      <Routes>
        <Route path="/" element={<Dealers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dealer/:id" element={<Dealer />} />
        <Route path="/postreview/:id" element={<PostReview />} />
      </Routes>
    </main>
  </>
);

export default App;
