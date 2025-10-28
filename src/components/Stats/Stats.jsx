import { statsData } from "../../data/statsData";
import "./Stats.css";

import upIcon from "../../assets/icons/up.png";
import downIcon from "../../assets/icons/down.png";
import documentIcon from "../../assets/icons/document.png";
import userIcon from "../../assets/icons/user.png";
import briefcaseIcon from "../../assets/icons/briefcase.png";

export default function Stats() {
  return (
    <>
      <div className="statcard-div">
        <p className="statcard-title">
          {" "}
          <img
            src={userIcon}
            alt="Open Positions"
            className="statcard-title-img"
            color=""
          />
          Total Employees
        </p>
        <p className="statcard-title">
          <img
            src={documentIcon}
            alt="Open Positions"
            className="statcard-title-img"
          />
          Total Applicants
        </p>
        <p className="statcard-title">
          <img
            src={briefcaseIcon}
            alt="Open Positions"
            className="statcard-title-img"
          />
          Open Positions
        </p>
      </div>
      <div>
        <div className="statcard-row">
          <p className="statcard-value1">{statsData[0].value}</p>
          <p className="statcard-value2">{statsData[1].value}</p>
          <p className="statcard-value3">{statsData[2].value}</p>
        </div>
        <div className="statcard-row">
          <p className="statcard-growth">
            <span style={{ color: "green" }}>
              <img src={upIcon} alt="Up Icon" style={{ marginRight: "6px" }} />{" "}
              {statsData[0].growth}%{" "}
            </span>
            this month
          </p>
          <p className="statcard-growth">
            <span style={{ color: "red" }}>
              <img
                src={downIcon}
                alt="Down Icon"
                style={{ marginRight: "6px" }}
              />{" "}
              {statsData[1].growth}%
            </span>{" "}
            this month
          </p>
          <p className="statcard-growth">
            <span style={{ color: "green" }}>
              <img src={upIcon} alt="Up Icon" style={{ marginRight: "6px" }} />
              {statsData[2].growth}%
            </span>{" "}
            this month
          </p>
        </div>
      </div>
    </>
  );
}
