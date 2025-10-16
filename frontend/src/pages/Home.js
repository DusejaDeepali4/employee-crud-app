import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';

export default function Home() {

    const [emp, setEmp] = useState([]);

    const { empId } = useParams()

    useEffect(() => {
        loadEmp();
    }, []);

    const loadEmp = async () => {
        const result = await axios.get("http://localhost:8080/employee/allemployee");
        setEmp(result.data);
    };

    const deleteUser = async (empId) => {
        await axios.delete(`http://localhost:8080/employee/${empId}}`)
        loadEmp()
    }

    return (
        <div className='container'>
            <div className='py-4'>
                <table className=" table border shadow">
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col"> Name</th>
                            <th scope="col">Department</th>
                            <th scope="col">Email</th>
                            <th scope="col">Salary</th>
                        </tr>
                    </thead>
                    <tbody>
                        {emp.map((e, index) => (
                            // Explicitly return JSX inside the map
                            <tr key={index}>
                                <th scope="row">{index + 1}</th>
                                <td>{e.ename}</td>
                                <td>{e.dd}</td>
                                <td>{e.ee}</td>
                                <td>{e.sal}</td>
                                <td>
                                    <Link className='btn btn-primary mx-2' to={`/employee/getemployee/${emp.empId}`}>View</Link>

                                    <Link className='btn btn-outline-primary mx-2'
                                        to={`/updatemployee/${emp.empId}`}
                                    >Edit</Link>
                                    <button className='btn btn-danger mx-2'
                                        onClick={() => deleteUser(emp.empId)}
                                    >Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}