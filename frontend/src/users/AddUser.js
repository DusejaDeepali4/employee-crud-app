import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function AddUser() {

    let navigate=useNavigate()

const [emp,setEmp]=useState({
    ename:"",
    dd:"",
    ee:"",
    sal:""
})

const{ename,dd,ee,sal}=emp

const onInputChange=(e)=>{
setEmp({...emp,[e.target.name]:e.target.value})
}

const onSubmit=async (e)=>{
e.preventDefault();
await axios.post("http://localhost:8080/employee/addemployee",emp);
navigate("/");
}

    return (
        <div className='container'>
                <div className='row'>
                    <div className='col-md-6 offset-md-3 border rounded p-4 md-2 shadow'>
                        <h2 className='text-center m-4'>Register Employee</h2>
                        <form onSubmit={(e)=>onSubmit(e)}>
                        <div className='mb-3'>
                            <label htmlFor='Employee_name' className='form-label'>Name: </label>
                            <input type={'text'} className='form-control' placeholder='Enter Your Name' name='ename' value={ename} onChange={(e)=>onInputChange(e)}/>
                        </div>
                        <div className='mb-3'>
                            <label htmlFor='Department' className='form-label'>Department: </label>
                            <input type={'text'} className='form-control' placeholder='Department' name='dd' value={dd} onChange={(e)=>onInputChange(e)}/>
                        </div>
                        <div className='mb-3'>
                            <label htmlFor='Email_Id' className='form-label'>EmailID: </label>
                            <input type={'email'} className='form-control' placeholder='Enter Your Email' name='ee' value={ee} onChange={(e)=>onInputChange(e)}/>
                        </div>
                        <div className='mb-3'>
                            <label htmlFor='Salary' className='form-label'>Salary: </label>
                            <input type={'number'} className='form-control' placeholder='Enter Your Salary' name='sal' value={sal} onChange={(e)=>onInputChange(e)}/>
                        </div>
                        <button type='submit' className='btn btn-outline-primary'>Submit</button>
                        <Link className='btn btn-outline-danger mx-2' to="/">Cancel</Link>
                        </form>
                    </div>
                </div>
        </div>
    )
}