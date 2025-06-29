import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { solid } from "@fortawesome/fontawesome-svg-core/import.macro";
import "./navbar.css";

import "primeicons/primeicons.css";

function Navbar() {
  const [click, setClick] = useState(false);
  const menuClick = () => setClick(!click);
  // const [button, setButton] = useState(true);
  const closeMobileMenu = () => setClick(false);
  // const showButton = () => {
  //   if (window.innerWidth <= 960) {
  //     setButton(false);
  //   } else {
  //     setButton(true);
  //   }
  // };
  // useEffect(() => {
  //   showButton();
  // }, []);
  // window.addEventListener("resize", showButton);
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
    marginTop: "-10px", // moves it upward
    marginLeft:"0"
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
          <div className="menu-icon"></div>
          <ul className={click ? "nav-menu active" : "nav-menu"}>
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-links" : "nav-links"
                }
                onClick={closeMobileMenu}
                end
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  isActive ? "nav-links" : "nav-links"
                }
                onClick={closeMobileMenu}
              >
                SignUp
              </NavLink>
            </li>
             <li>
              <NavLink
                to="/inventory"
                className={({ isActive }) =>
                  isActive ? "nav-links" : "nav-links"
                }
                onClick={closeMobileMenu}
              >
                Inventory
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/aboutus"
                className={({ isActive }) =>
                  isActive ? "nav-links" : "nav-links"
                }
                onClick={closeMobileMenu}
              >
                About Us
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
