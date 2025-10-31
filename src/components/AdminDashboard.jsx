import React, { useState, useEffect } from "react";

function AdminDashboard({ onLogout }) {
  const [staffList, setStaffList] = useState(
    JSON.parse(localStorage.getItem("staffList")) || []
  );
  const [newStaff, setNewStaff] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    localStorage.setItem("staffList", JSON.stringify(staffList));
  }, [staffList]);

 const addStaff = () => {
  if (!newStaff || !password) return alert("Enter staff name and password!");
  if (staffList.find((s) => s.name === newStaff)) return alert("Staff already exists!");
  const newMember = { name: newStaff, password, attendance: "Not Marked" };
  setStaffList([...staffList, newMember]);
  setNewStaff("");
  setPassword("");
};


  const removeStaff = (index) => {
    const updated = [...staffList];
    updated.splice(index, 1);
    setStaffList(updated);
  };

  return (
    <div className="dashboard-container">
      <h2>Admin Dashboard</h2>
      <div className="add-section">
        <input
          type="text"
          placeholder="Staff Name"
          value={newStaff}
          onChange={(e) => setNewStaff(e.target.value)}
        />
        <input
          type="password"
          placeholder="Staff Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={addStaff}>Add Staff</button>
      </div>

      <h3>Staff List</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Attendance</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {staffList.map((staff, index) => (
            <tr key={index}>
              <td>{staff.name}</td>
              <td>{staff.attendance}</td>
              <td>
                <button onClick={() => removeStaff(index)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={onLogout} className="logout-btn">
        Logout
      </button>
    </div>
  );
}

export default AdminDashboard;
