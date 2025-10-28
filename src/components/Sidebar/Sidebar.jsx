import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <img src="images/logo.png" alt="Logo" className="sidebar-logo" />

      <button className="sidebar-dashboard-btn">
        <img
          src="/icons/dashboard.png"
          alt="Dashboard"
          className="sidebar-icon-btn"
        />
        Dashboard
      </button>

      <br />

      <button className="sidebar-buttons">
        <img
          src="/icons/user.png"
          alt="Employees"
          className="sidebar-icon-btn"
        />
        Employees
      </button>
    </aside>
  );
}
