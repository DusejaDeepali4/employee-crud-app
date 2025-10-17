import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

export default function EditUser() {
  const navigate = useNavigate();
  const { empId } = useParams(); // matches your App.js route

  const [emp, setEmp] = useState({
    ename: "",
    dd: "",   // Department as string
    ee: "",   // Email
    sal: ""   // Salary
  });

  const { ename, dd, ee, sal } = emp;

  // Handle input change
  const onInputChange = (e) => {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  };

  // Load employee details when component mounts
  useEffect(() => {
    loadEmployee();
  }, []);

  const loadEmployee = async () => {
    try {
      const result = await axios.get(`http://localhost:8080/employee/getemployee/${empId}`);
      // If Department is an enum object, convert to string if needed
      setEmp({
        ename: result.data.ename || "",
        dd: result.data.dd || "",
        ee: result.data.ee || "",
        sal: result.data.sal || ""
      });
    } catch (error) {
      console.error("Error loading employee:", error);
      alert("Failed to load employee data.");
    }
  };

  // Submit updated employee
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8080/employee/updatemployee/${empId}`, emp);
      alert("Employee updated successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error updating employee:", error);
      alert("Failed to update employee.");
    }
  };

  return (
    <div className='container'>
      <div className='row'>
        <div className='col-md-6 offset-md-3 border rounded p-4 md-2 shadow'>
          <h2 className='text-center m-4'>Edit Employee</h2>
          <form onSubmit={onSubmit}>
            <div className='mb-3'>
              <label htmlFor='ename' className='form-label'>Name: </label>
              <input
                type='text'
                className='form-control'
                placeholder='Enter Name'
                name='ename'
                value={ename}
                onChange={onInputChange}
              />
            </div>

            <div className='mb-3'>
              <label htmlFor='dd' className='form-label'>Department: </label>
              <input
                type='text'
                className='form-control'
                placeholder='Enter Department'
                name='dd'
                value={dd}
                onChange={onInputChange}
              />
            </div>

            <div className='mb-3'>
              <label htmlFor='ee' className='form-label'>Email: </label>
              <input
                type='email'
                className='form-control'
                placeholder='Enter Email'
                name='ee'
                value={ee}
                onChange={onInputChange}
              />
            </div>

            <div className='mb-3'>
              <label htmlFor='sal' className='form-label'>Salary: </label>
              <input
                type='number'
                className='form-control'
                placeholder='Enter Salary'
                name='sal'
                value={sal}
                onChange={onInputChange}
              />
            </div>

            <button type='submit' className='btn btn-outline-primary'>Submit</button>
            <Link className='btn btn-outline-danger mx-2' to="/">Cancel</Link>
          </form>
        </div>
      </div>
    </div>
  );
}
