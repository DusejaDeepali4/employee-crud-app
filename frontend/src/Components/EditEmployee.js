// src/components/EditEmployee.js
import axios from "axios";
import React, { useState, useEffect } from "react";
import "./EditEmployee.css";

const EditEmployee = ({ empId, onClose, onUpdate }) => {
  const [employee, setEmployee] = useState({
    ename: "",
    dd: "",
    ee: "",
    sal: ""
  });
 

  // Fetch employee details by ID
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/employee/getemployee/${empId}`);
        setEmployee(res.data);
      } catch (err) {
        console.error("Error fetching employee:", err);
      }
    };
    fetchEmployee();
  }, [empId]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8080/employee/updatemployee/${empId}`, employee);
      onUpdate(); // Refresh employee list
      onClose();  // Close modal
    } catch (err) {
      console.error("Error updating employee:", err);
    }
  };

  return (
    <div className="edit-employee-overlay">
      <div className="edit-employee-container">
        <h3>Edit Employee</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="ename"
            value={employee.ename}
            onChange={handleChange}
            placeholder="Name"
            required
          />
          <input
            type="text"
            name="dd"
            value={employee.dd}
            onChange={handleChange}
            placeholder="Department"
            required
          />
          <input
            type="email"
            name="ee"
            value={employee.ee}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <input
            type="number"
            name="sal"
            value={employee.sal}
            onChange={handleChange}
            placeholder="Salary"
            required
          />
          <div className="edit-buttons">
            <button type="submit">Update</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEmployee;
