import { recentActivity } from "../../data/recentActivityData";
import "./RecentActivity.css";
import bluebarIcon from "../../assets/icons/bluebar.png";

export default function RecentActivity() {
  return (
    <>
      <h3>
        {" "}
        <img src={bluebarIcon} alt="Bar" className="recentactivity-bar" />{" "}
        Recent Activity
      </h3>
      {recentActivity.map((item, index) => (
        <div className="recentactivity-item" key={index}>
          <p className="recentactivity-title">
            <img
              src={item.icon}
              alt="Activity Icon"
              className="recentactivity-icon"
            />
            {item.title}
          </p>
          <span className="recentactivity-date">{item.date}</span>
        </div>
      ))}
    </>
  );
}
