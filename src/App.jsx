import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";

const navbarStyle = {
  backgroundColor: "#ede4e4ff",
  padding: "15px 0",
};

const navLinksStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "25px",
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px",
};

function App() {
  return (
    <BrowserRouter>

      {/* HEADER WITH STYLES */}
      <header style={navbarStyle}>
        <nav style={navLinksStyle}>
          <a href="/home" style={linkStyle}>Home</a>
          <a href="/about" style={linkStyle}>About</a>
          <a href="/products" style={linkStyle}>Products</a>
          <a href="/signin" style={linkStyle}>Signin</a>
          <a href="/signup" style={linkStyle}>Signup</a>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
