import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    loadEmployees();
  }, []);

  // ✅ Fetch all employees
  const loadEmployees = async () => {
    try {
      const result = await axios.get("http://localhost:8080/employee/allemployee");
      setEmployees(result.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  // ✅ Delete employee by ID
  const deleteEmployee = async (eid) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    try {
      await axios.delete(`http://localhost:8080/employee/deletemployee/${eid}`);
      alert("Employee deleted successfully!");
      loadEmployees(); // refresh list
    } catch (error) {
      console.error("Error deleting employee:", error);
      alert("Failed to delete employee. Please check backend logs.");
    }
  };

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Employee List</h2>

      <table className="table table-bordered table-striped shadow text-center">
        <thead className="table-primary">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.map((emp, index) => (
              <tr key={emp.eid}>
                <td>{index + 1}</td>
                <td>{emp.ename}</td>
                <td>{emp.dd}</td>
                <td>{emp.ee}</td>
                <td>{emp.sal}</td>
                <td>
                  <Link className="btn btn-primary mx-2" to={`/viewUser/${emp.eid}`}>
                    View
                  </Link>

                  <Link className="btn btn-outline-primary mx-2" to={`/editUser/${emp.eid}`}>
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger mx-2"
                    onClick={() => deleteEmployee(emp.eid)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-muted">
                No employees found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
