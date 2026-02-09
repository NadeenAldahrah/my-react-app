import { useState } from "react";
import { CoursesData, employeesData } from "../data/data";

function CoursesPage() {
  const [courses, setCourses] = useState(CoursesData);
  const [selectedEmployee, setSelectedEmployee] = useState({}); 
  const enrollEmployee = (courseId) => {
    const employeeId = selectedEmployee[courseId];
    if (!employeeId) return;

    const employee = employeesData.find((e) => e.id === Number(employeeId));
    if (!employee) return;

    setCourses(
      courses.map((course) => {
        if (course.id !== courseId) return course;

        const alreadyEnrolled = course.enrolledEmployees?.some(
          (e) => e.id === employee.id
        );
        if (alreadyEnrolled) return course; 

        return {
          ...course,
          enrolledEmployees: course.enrolledEmployees
            ? [...course.enrolledEmployees, employee]
            : [employee],
        };
      })
    );
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <h2>Courses</h2>
      </div>

      <div className="courses-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <h3>{course.title}</h3>

            <p>Enrolled: {course.enrolledEmployees?.length || 0}</p>

            <p>
              Status:{" "}
              <span
                className={
                  course.status === "Open" ? "badge active" : "badge inactive"
                }
              >
                {course.status}
              </span>
            </p>
            <div className="enrolled-list">
              {course.enrolledEmployees && course.enrolledEmployees.length > 0 ? (
                course.enrolledEmployees.map((emp) => (
                  <div
                    key={emp.id}
                    className="enrolled-item"
                    style={{ display: "flex", alignItems: "center", marginBottom: "6px" }}
                  >
                    <img
                      src={emp.image}
                      alt="employee"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        marginRight: "8px",
                      }}
                    />
                    <span>{emp.name}</span>
                  </div>
                ))
              ) : (
                <p>No employees enrolled yet</p>
              )}
            </div>

            <select
              className="select-employee-dropdown"  
              value={selectedEmployee[course.id] || ""}
              onChange={(e) =>
                setSelectedEmployee({
                  ...selectedEmployee,
                  [course.id]: e.target.value,
                })
              }
            >
              <option value="">Select employee</option>
              {employeesData.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name}
                </option>
              ))}
            </select>

            <div className="card-actions" style={{ marginTop: "10px" }}>
              <button
                className="select-employee-btn"  
                onClick={() => enrollEmployee(course.id)}
              >
                Enroll
              </button>

              <button
                className="btn-delete"
                onClick={() => deleteCourse(course.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoursesPage;