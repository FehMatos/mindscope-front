import { useState } from "react";
import "./Navbar.css";

import SearchIcon from "../../assets/icons/search.png";
import NotificationIcon from "../../assets/icons/notifications.png";
import photo from "../../assets/images/Anouk.png";
import dropdownIcon from "../../assets/icons/dropdown.png";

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
            <img src={SearchIcon} alt="Search" />
          </button>
          <div className="dropdown-container">
            <button className="navbar-btns">
              {" "}
              <img src={NotificationIcon} alt="Notification" />
            </button>
            <div className="dropdown-menu"></div>
          </div>
          <div className="dropdown-container">
            <p className="navbar-user">
              <img src={photo} alt="User" className="navbar-img" />
              Anouk de Vries <img src={dropdownIcon} alt="" />{" "}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
