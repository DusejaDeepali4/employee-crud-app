import React, { useState } from "react";
import axios from "axios";
import EditEmployee from "./EditEmployee";
import "./EmployeeHomePage.css";

const EmployeeHomePage = () => {
  const [employees, setEmployees] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // ✅ Fetch all employees
  const fetchEmployees = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/employee/allemployee`);
      setEmployees(res.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  // ✅ Delete employee
  // const deleteEmployee = async (id) => {
  //   try {
  //     await axios.delete(`http://localhost:8080/employee/deletemployee/${id}`);
  //     fetchEmployees(); // refresh list
  //   } catch (err) {
  //     console.error("Error deleting employee:", err);
  //   }
  // };
  const deleteEmployee = async (id) => {
  if (window.confirm("Are you sure you want to delete this employee?")) {
    try {
      await axios.delete(` http://localhost:8080/employee/deletemployee/${id} `);
      if (response.status === 200) { // check HTTP status
        alert("Employee deleted successfully!");
        fetchEmployees(); // refresh list after deletion
      } else {
        alert("Failed to delete employee. Status: " + response.status);
      }
    } catch (error) {
      console.error("Error deleting employee:", error);
      alert("Failed to delete employee. Please try again.");
    }
  }


  };

  // ✅ Search employee by name/email/etc.
  const searchEmployee = async () => {
    if (!searchQuery.trim()) {
      fetchEmployees();
      return;
    }
    try {
      const res = await axios.get(`http://localhost:8080/employee/search/${searchQuery}`);
      if (res.data) setEmployees([res.data]);
      else setEmployees([]);
    } catch (err) {
      console.error("Error searching employee:", err);
      setEmployees([]);
    }
  };

  return (
    <div className="employee-home-container">
      {/* Header */}
      <header className="header">
        <h1>Employee Management System</h1>
      </header>

      {/* Controls */}
      <div className="controls">
        <button className="fetch-btn" onClick={fetchEmployees}>
          Get All Employees
        </button>

        <input
          type="text"
          placeholder="Search employee..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="search-btn" onClick={searchEmployee}>
          Search
        </button>
      </div>

      {/* Employee Cards */}
      <div className="employee-cards">
        {employees.length > 0 ? (
          employees.map((emp) => (
            <div key={emp.id} className="employee-card">
              <h3>{emp.ename}</h3>
              <p><strong>Department:</strong> {emp.dd}</p>
              <p><strong>Email:</strong> {emp.ee}</p>
              <p><strong>Salary:</strong> ₹{emp.sal}</p>
              <div className="employee-actions">
                <button
                  className="edit-btn"
                  onClick={() => setEditingId(emp.id)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteEmployee(emp.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-data">No employees available</p>
        )}
      </div>

      {/* Edit Modal */}
      {editingId && (
        <EditEmployee
          empId={editingId}
          onClose={() => setEditingId(null)}
          onUpdate={fetchEmployees}
        />
      )}
    </div>
  );
};

export default EmployeeHomePage;
