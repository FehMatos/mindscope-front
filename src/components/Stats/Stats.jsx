import { statsData } from "../../data/statsData";
import "./Stats.css";

import upIcon from "../../assets/icons/up.png";
import downIcon from "../../assets/icons/down.png";
import documentIcon from "../../assets/icons/document.png";
import userIcon from "../../assets/icons/user.png";
import briefcaseIcon from "../../assets/icons/briefcase.png";

export default function Stats() {
  return (
    <div className="stats-container">
      <div className="stat-card">
        <p className="statcard-title">
          <img src={userIcon} alt="Employees" className="statcard-title-img" />
          Total Employees
        </p>
        <p className="statcard-value">{statsData[0].value}</p>
        <p className="statcard-growth">
          <span style={{ color: "green" }}>
            <img src={upIcon} alt="Up Icon" style={{ marginRight: "6px" }} />
            {statsData[0].growth}%
          </span>{" "}
          this month
        </p>
      </div>

      <div className="stat-card">
        <p className="statcard-title">
          <img
            src={documentIcon}
            alt="Applicants"
            className="statcard-title-img"
          />
          Total Applicants
        </p>
        <p className="statcard-value">{statsData[1].value}</p>
        <p className="statcard-growth">
          <span style={{ color: "red" }}>
            <img
              src={downIcon}
              alt="Down Icon"
              style={{ marginRight: "6px" }}
            />
            {statsData[1].growth}%
          </span>{" "}
          this month
        </p>
      </div>
      <div className="stat-card">
        <p className="statcard-title">
          <img
            src={briefcaseIcon}
            alt="Positions"
            className="statcard-title-img"
          />
          Open Positions
        </p>
        <p className="statcard-value">{statsData[2].value}</p>
        <p className="statcard-growth">
          <span style={{ color: "green" }}>
            <img src={upIcon} alt="Up Icon" style={{ marginRight: "6px" }} />
            {statsData[2].growth}%
          </span>{" "}
          this month
        </p>
      </div>
    </div>
  );
}
