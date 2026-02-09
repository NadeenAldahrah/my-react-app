import { employeesData } from "../data/data"
import { useState } from "react"
import EmployeeModal from "./EmployeeModal" 
import pic1 from "../assets/pic1.png";
import pic2 from "../assets/pic2.png";

function EmployeePage() {
    const [employees, setEmployees] = useState(employeesData)

    const deleteEmployee = (id) => {
        setEmployees(employees.filter((emp) => emp.id !== id));
    }
const [formData, setFormData] = useState({
  name: "",
  department: "",
  position: "",
  status: "",
  gender: ""
});


    const [showForm, setShowForm] = useState(false)
    const [editingEmployee, setEditingEmployee] = useState(null)
const handleSubmit = (e) => {
  e.preventDefault();

  const selectedImage = formData.gender === "female" ? pic1 : pic2;

  if (editingEmployee) {
    setEmployees(
      employees.map((emp) =>
        emp.id === editingEmployee.id
          ? {
              ...emp,
              name: formData.name,
              department: formData.department,
              position: formData.position,
              status: formData.status,
              image: selectedImage,
            }
          : emp
      )
    );
  } else {
    const newEmployee = {
      id: employees.length + 1,
      name: formData.name,
      department: formData.department,
      position: formData.position,
      status: formData.status,
      gender: formData.gender,
      image: selectedImage, 
    };

    setEmployees([...employees, newEmployee]);
  }

  closeForm();
};

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }
const openAddForm = () => {
  setEditingEmployee(null);
  setFormData({ name: "", department: "", position: "", status: "", gender: "" });
  setShowForm(true);
};

const closeForm = () => {
  setEditingEmployee(false);
  setFormData({ name: "", department: "", position: "", status: "", gender: "" });
  setShowForm(false);
};


    const openEditForm = (employee) => {
        setEditingEmployee(employee)
        setFormData({
            name: employee.name,
            department: employee.department,
            position: employee.position,
            status: employee.status,
            image: employee.image
        });
        setShowForm(true);
    }

    return (
        <>
            <EmployeeModal
                showForm={showForm}
                editingEmployee={editingEmployee}
                formData={formData}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
                closeForm={closeForm}
            />

            <div className="page-header">
                <h2>Employees</h2>
                <button onClick={openAddForm} className="btn-add">Add Employee +</button>
            </div>

            <table className="table">
                <thead>
                    <tr>
                        <th>Employee-ID</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Position</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((emp) => (
                        <tr key={emp.id}>
                            <td>{emp.id}</td>
                            <td>
                                <img
                                    src={emp.image}
                                    alt="Employee"
                                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                                />
                            </td>
                            <td>{emp.name}</td>
                            <td>{emp.department}</td>
                            <td>{emp.position}</td>
                            <td>
                                <td>
  <span
    className={`badge ${
      emp.status === "Active" ? "active" : "inactive"
    }`}
  >
    {emp.status}
  </span>
</td>

                            </td>
                            <td>
                                <button className="btn-edit" onClick={() => openEditForm(emp)}>Edit</button>
                                <button className="btn-delete" onClick={() => deleteEmployee(emp.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}

export default EmployeePage;
