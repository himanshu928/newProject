import React from "react";

function Navbar() {
  return (
    <header>
      <nav>
        <a href="#" className="logo">
          <h1>CodeBlock</h1>
        </a>
        <ul className="nav-links">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Services</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
        <div className="searchBar">
          <div className="searchIconBar">
            <a href=""><i class="fa-solid fa-magnifying-glass"></i></a>
            <input type="text" placeholder="Search..." />
          </div>

          <button className="search-btn">Search</button>
        </div>
        <div className="buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
