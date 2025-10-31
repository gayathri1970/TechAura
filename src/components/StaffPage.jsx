import React, { useEffect, useState } from "react";

function StaffPage({ onLogout }) {
  const [staffList, setStaffList] = useState(
    JSON.parse(localStorage.getItem("staffList")) || []
  );

  const username = localStorage.getItem("username") || "staff";

  const handleAttendance = (status) => {
    const updated = staffList.map((s) =>
      s.name === username ? { ...s, attendance: status } : s
    );
    setStaffList(updated);
    localStorage.setItem("staffList", JSON.stringify(updated));
  };

  useEffect(() => {
    localStorage.setItem("staffList", JSON.stringify(staffList));
  }, [staffList]);

  const staffData = staffList.find((s) => s.name === username);

  return (
    <div className="attendance-container">
      <h2>Staff Attendance</h2>
      <p>Welcome, <b>{username}</b></p>
      <p>Select your attendance status:</p>
      <div>
        <button onClick={() => handleAttendance("Present")}>Present</button>
        <button onClick={() => handleAttendance("Absent")}>Absent</button>
      </div>
      <p>
        You marked yourself as:{" "}
        <b>{staffData?.attendance || "Not Marked"}</b>
      </p>
      <button className="logout-btn" onClick={onLogout}>Logout</button>
    </div>
  );
}

export default StaffPage;
