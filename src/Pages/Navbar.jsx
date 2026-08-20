import React from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <nav>
        <NavLink
          to="/home"
          className={(e) => {
            return e.isActive ? "red" : "";
          }}
        >
          Home
        </NavLink>

        <NavLink
          to="/add"
          className={(e) => {
            return e.isActive ? "red" : "";
          }}
        >
          Add Contact
        </NavLink>
      </nav>
    </div>
  );
}

export default Navbar;
