// src/components/Navbar.jsx
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: "15px" }}>Payment</Link>
      <Link to="/track-order">Track Order</Link>
    </nav>
  );
}

export default Navbar;
