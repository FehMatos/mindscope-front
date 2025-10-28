import { recentActivity } from "../../data/recentActivityData";
import "./RecentActivity.css";

export default function RecentActivity() {
  return (
    <>
      <h3>
        {" "}
        <img
          src="/icons/bluebar.png"
          alt="Bar"
          className="recentactivity-bar"
        />{" "}
        Recent Activity
      </h3>
      {recentActivity.map((recentActivity, index) => (
        <div key={index}>
          <p className="recentactivity-title">
            <img
              src={recentActivity.icon}
              alt="Activity Icon"
              className="recentactivity-icon"
            />
            {recentActivity.title}
          </p>
          <span className="recentactivity-date">{recentActivity.date}</span>
        </div>
      ))}
    </>
  );
}
