import StatCard from "./StatCard";
import EmployeePage from "./EmployeePage.jsx"; 
import CoursesPage from "./CoursesPage.jsx"; 
import { employeesData, CoursesData } from "../data/data";
import DepartmentsPage from "./DepartmentsPage.jsx";
import TodayTasksCard from "./TodayTasksCard";
function MainContent({ activePage }) {
  const totalEmployees = employeesData.length;
  const totalCourses = CoursesData.length;
  const totalDepartments = [...new Set(employeesData.map(emp => emp.department))].length;

  if (activePage === "employees") {
    return (
      <main className="main">
        <EmployeePage />
      </main>
    );
  }

  if (activePage === "courses") { 
    return (
      <main className="main">
        <CoursesPage />
      </main>
    );
  }
  if (activePage === "departments") {
  return (
    <main className="main">
      <DepartmentsPage />
    </main>
  );
}

return (
  <div className="main-content">
  <h2>Admin Dashboard</h2>
  <div className="card-grid">
    <StatCard title="Total Employees" value={totalEmployees} />
    <StatCard title="Total Courses" value={totalCourses} />
    <StatCard title="Total Departments" value={totalDepartments} />
  </div>
  <div style={{ marginTop: "24px" }}>
    <TodayTasksCard />
  </div>
</div>
);
}

export default MainContent;

