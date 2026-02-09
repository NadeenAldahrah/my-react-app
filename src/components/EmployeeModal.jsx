function EmployeeModal({
  showForm,
  formData,
  handleInputChange,
  handleSubmit,
  closeForm
}) {
  return (
    <>
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add Employee</h3>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Position</label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select
  name="status"
  value={formData.status}
  onChange={handleInputChange}
  required
>
  <option value="">Select status</option>
  <option value="Active">Active</option>
  <option value="On Leave">On Leave</option>
</select>

              </div>

              <div className="form-group">
                <label>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div className="form">
                <button type="submit" className="btn-add">Add</button>
                <button type="button" className="btn-cancel" onClick={closeForm}>
                  Cancel
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </>
  );
}

export default EmployeeModal;


