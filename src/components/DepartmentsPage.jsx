import { useState } from "react";
import { employeesData } from "../data/data";

function DepartmentsPage() {
  const [employees] = useState(employeesData);

  const departments = [...new Set(employees.map(emp => emp.department))];

  const [selectedDept, setSelectedDept] = useState(null);

  const filteredEmployees = selectedDept
    ? employees.filter(emp => emp.department === selectedDept)
    : [];

  if (selectedDept) {
    return (
      <div className="page-center-wrapper">
        <div className="page-center-card">
          <h2 style={{ marginBottom: "16px" }}>
            Employees in {selectedDept}
          </h2>

          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Name</th>
                <th>Position</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>
                    <img
                      src={emp.image}
                      alt="Employee"
                      style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "50%" }}
                    />
                  </td>
                  <td>{emp.name}</td>
                  <td>{emp.position}</td>
                  <td>
                    <span
                      className={
                        emp.status === "Active" ? "badge active" : "badge inactive"
                      }
                    >
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <button
              className="btn-delete"
              onClick={() => setSelectedDept(null)}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h2>Departments</h2>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Department Name</th>
            <th>Number of Employees</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dept, index) => {
            const count = employees.filter(emp => emp.department === dept).length;

            return (
              <tr key={index}>
                <td>{dept}</td>
                <td>{count}</td>
                <td>
                  <button
                    className="btn-edit"
                    onClick={() => setSelectedDept(dept)}
                  >
                    View Employees
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default DepartmentsPage;