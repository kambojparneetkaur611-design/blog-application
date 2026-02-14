import React, { useContext, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Login from './Pages/Login.jsx'
import Register from './Pages/Register.jsx'
import Navbar from './components/Navbar.jsx'
import { ToastContainer, toast } from 'react-toastify'
import UserContext from './UserContext'
import Dashboard from './Pages/Dashboard.jsx'
import PageNotFound from './Pages/Notfound'
import CreateBlog from './Pages/Createblog.jsx'
import Updateblog from './Pages/updateblog.jsx' 

function App() {
  const { user, login } = useContext(UserContext);
  let userdata = JSON.parse(localStorage.getItem("userdata"))
  useEffect(() => {
    if (userdata) {
      login(userdata);
    }
  }, []);
  return (
    <div>
      <Navbar />
      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
         <Route path="/createblog" element={<CreateBlog />} />
        <Route path='/register' element={<Register />} />
        <Route path='/updateblog' element={<Updateblog />} />
        <Route path='/Dashboard' element={user ? <Dashboard /> : <Login />} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>
      <ToastContainer />
    </div>
  )
}
export default App