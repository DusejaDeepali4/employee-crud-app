import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

export default function ViewUser() {
  const [emp, setEmp] = useState({});
  const { empId } = useParams();

  useEffect(() => {
    loadEmp();
  }, []);

  const loadEmp = async () => {
    const result = await axios.get(`http://localhost:8080/employee/getemployee/${empId}`);
    setEmp(result.data);
  };

  return (
    <div className='container'>
      <div className='row'>
        <div className='col-md-6 offset-md-3 border rounded p-4 md-2 shadow'>
          <h2 className='text-center m-4'>Employee Details</h2>
          <div className='card'>
            <div className='card-header'>
              Details of Emp Id: {empId}
              <ul className='list-group-flush'>
                <li className='list-group-item'>
                  <b>Name: </b> {emp.ename}
                </li>
                <li className='list-group-item'>
                  <b>Department: </b> {emp.dd}
                </li>
                <li className='list-group-item'>
                  <b>Email: </b> {emp.ee}
                </li>
                <li className='list-group-item'>
                  <b>Salary: </b> {emp.sal}
                </li>
              </ul>
            </div>
          </div>
          <Link className='btn btn-primary my-2' to="/">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}