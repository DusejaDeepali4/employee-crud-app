import logo from './logo.svg';
import './App.css';
//import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './layout/Navbar';
import Home from './pages/Home';
import {Routes, Route } from 'react-router-dom';
import AddUser from './users/AddUser';
import EditUser from './users/EditUser';
import ViewUser from './users/ViewUser';

function App() {
  return (
    <div className="App">
        <Navbar/>
        <Routes>
          <Route exact path="/" element={<Home/>}/>
          <Route exact path="/addUser" element={<AddUser/>}/>
          <Route exact path="/editUser/:empId" element={<EditUser/>}/>
          <Route exact path="/viewUser/:empId" element={<ViewUser/>} />
        </Routes>
    </div>
  );
}

export default App;