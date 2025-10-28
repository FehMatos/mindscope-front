import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [showInput, setShowInput] = useState(false);
  return (
    <>
      <div className="navbar">
        <p
          className="navbar-company"
          style={{ fontWeight: 500, fontFamily: "Inter, sans-serif" }}
        >
          Company ABC
        </p>
        <div className="navbar-right">
          {showInput && <input type="text" className="navbar-input" />}

          <button
            className="navbar-btns"
            onClick={() => setShowInput((prev) => !prev)}
          >
            <img src="/icons/search.png" alt="Search" />
          </button>
          <div className="dropdown-container">
            <button className="navbar-btns">
              {" "}
              <img src="/icons/notifications.png" alt="Notification" />
            </button>
            <div className="dropdown-menu"></div>
          </div>
          <div className="dropdown-container">
            <p className="navbar-user">
              <img src="/images/Anouk.png" alt="User" className="navbar-img" />
              Anouk de Vries <img src="/icons/dropdown.png" alt="" />{" "}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
