import { newEmployees } from "../../data/newEmployeesData";
import "./NewEmployee.css";
import bluebarIcon from "../../assets/icons/bluebar.png";
export default function NewEmployee() {
  return (
    <>
      <div className="newemployee">
        <h3 className="newemployee-h3">
          {" "}
          <img src={bluebarIcon} alt="Bar" className="newemployee-bar" /> New
          Employees
        </h3>
        <div className="newemployee-div">
          <p className="newemployee-title">Name </p>
          <p className="newemployee-title">Email </p>
          <p className="newemployee-title">Joined </p>
        </div>

        {newEmployees.map((emp, index) => (
          <div className="employee-row" key={index}>
            <div className="cell name-cell">
              <div className="name-top">
                <img
                  src={emp.avatar}
                  alt={emp.name}
                  className="newemployee-img"
                />
                <p className="newemployee-name">{emp.name}</p>
              </div>
              <p className="newemployee-role">{emp.role}</p>
            </div>

            <div className="cell email-cell">
              <p className="newemployee-email">{emp.email}</p>
            </div>

            <div className="cell joined-cell">
              <p className="newemployee-joined">{emp.joined}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
