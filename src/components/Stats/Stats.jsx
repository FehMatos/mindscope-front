import { statsData } from "../../data/statsData";
import "./Stats.css";

export default function Stats() {
  return (
    <>
      <div className="statcard-div">
        <p className="statcard-title">
          {" "}
          <img
            src="/icons/user.png"
            alt="Open Positions"
            className="statcard-title-img"
            color=""
          />
          Total Employees
        </p>
        <p className="statcard-title">
          <img
            src="/icons/document.png"
            alt="Open Positions"
            className="statcard-title-img"
          />
          Total Applicants
        </p>
        <p className="statcard-title">
          <img
            src="/icons/briefcase.png"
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
              <img
                src="/icons/up.png"
                alt="Up Icon"
                style={{ marginRight: "6px" }}
              />{" "}
              {statsData[0].growth}%{" "}
            </span>
            this month
          </p>
          <p className="statcard-growth">
            <span style={{ color: "red" }}>
              <img
                src="/icons/down.png"
                alt="Down Icon"
                style={{ marginRight: "6px" }}
              />{" "}
              {statsData[1].growth}%
            </span>{" "}
            this month
          </p>
          <p className="statcard-growth">
            <span style={{ color: "green" }}>
              <img
                src="/icons/up.png"
                alt="Up Icon"
                style={{ marginRight: "6px" }}
              />
              {statsData[2].growth}%
            </span>{" "}
            this month
          </p>
        </div>
      </div>
    </>
  );
}
