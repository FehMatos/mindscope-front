import "./Sidebar.css";
import dashboardIcon from "../../assets/icons/dashboard.png";
import userIcon from "../../assets/icons/user.png";
import logo from "../../assets/images/logo.png";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <img src={logo} alt="Logo" className="sidebar-logo" />

      <button className="sidebar-dashboard-btn">
        <img src={dashboardIcon} alt="Dashboard" className="sidebar-icon-btn" />
        Dashboard
      </button>

      <br />

      <button className="sidebar-buttons">
        <img src={userIcon} alt="Employees" className="sidebar-icon-btn" />
        Employees
      </button>
    </aside>
  );
}
