import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#333", color: "#fff" }}>
      <h2>E-Commerce</h2>
      <Link to="/" style={{ marginRight: "10px", color: "#fff" }}>
        Home
      </Link>
      <Link to="/cart" style={{ color: "#fff" }}>
        Cart
      </Link>

    </nav>
  );
}

export default Navbar;