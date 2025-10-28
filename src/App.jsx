import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import StatsLayout from "./components/Stats/StatsLayout";
import RecentActivity from "./components/RecentActivity/RecentActivity";
import NewEmployees from "./components/NewEmployees/NewEmployee";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <Navbar />

      <main className="dashboard">
        <h1 className="dashboard-title">Good morning!</h1>

        <div className="dashboard-top">
          <div className="left-column">
            <StatsLayout />
            <NewEmployees />
          </div>

          <div className="recent-activity">
            <RecentActivity />
          </div>
        </div>
      </main>
      <footer className="app-footer">
        <p>Powered by f:fthm:nds</p>
      </footer>
    </div>
  );
}

export default App;
