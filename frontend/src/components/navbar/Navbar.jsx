import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  const [click, setClick] = useState(false);
  const menuClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
            <div
              style={{
                backgroundColor: "#fff",
                padding: "0.1rem 0.2rem",
                borderRadius: "5px",
                display: "inline-block",
                marginTop: "-10px",
                marginLeft: "0",
              }}
            >
              <img
                src="images/a2zwhite.png"
                alt="A2Z Logo"
                style={{ width: "100px", height: "50px" }}
              />
            </div>
          </Link>

          <div className="menu-icon" onClick={menuClick}>
            <i
              className={click ? "pi pi-times" : "pi pi-bars"}
              style={{ color: "white" }}
            ></i>
          </div>

          <ul className={click ? "nav-menu active" : "nav-menu"}>
            <li className="nav-item">
              <NavLink
                to="/"
                className="nav-links"
                onClick={closeMobileMenu}
                end
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/signup" className="nav-links" onClick={closeMobileMenu}>
                SignUp
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/inventory"
                className="nav-links"
                onClick={closeMobileMenu}
              >
                Inventory
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/aboutus"
                className="nav-links"
                onClick={closeMobileMenu}
              >
                About Us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/contactus"
                className="nav-links"
                onClick={closeMobileMenu}
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
