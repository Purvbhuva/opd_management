import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import MyProfile from './pages/MyProfile'
import MyAppointment from './pages/MyAppointment'
import Appointment from './pages/Appointment'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AdminLayout from './admin/AdminLayout'
import AdminDashboard from './admin/pages/Dashboard'
import AdminAppointments from './admin/pages/Appointments'
import AdminAddDoctor from './admin/pages/AddDoctor'
import AdminDoctorsList from './admin/pages/DoctorsList'
import AdminRoute from './admin/AdminRoute'
import AdminHospital from './admin/pages/Hospital'
import ReceiptEntry from './admin/pages/ReceiptEntry'
import DoctorRoute from './doctor/DoctorRoute'
import DoctorLayout from './doctor/DoctorLayout'
import DocDashboard from './doctor/pages/Dashboard'
import DocAppointments from './doctor/pages/Appointments'
import DocProfile from './doctor/pages/Profile'

function App() {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      {/* here we do routing and there is navbar also so visible to all component*/}
      <Navbar/>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/doctors' element={<Doctors/>}/>
        <Route path='/doctors/:speciality' element={<Doctors/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/my-profile' element={<MyProfile/>}/>
        <Route path='/my-appointments' element={<MyAppointment/>}/>  
        <Route path='/appointment/:docId' element={<Appointment/>}/>
        {/* Admin Panel Routes */}
        <Route path='/admin' element={<AdminRoute><AdminLayout/></AdminRoute>}>
          <Route index element={<AdminDashboard/>}/>
          <Route path='appointments' element={<AdminAppointments/>}/>
          <Route path='add-doctor' element={<AdminAddDoctor/>}/>
          <Route path='doctors' element={<AdminDoctorsList/>}/>
          <Route path='hospital' element={<AdminHospital/>}/>
          <Route path='receipts' element={<ReceiptEntry/>}/>
        </Route>

        {/* Doctor Panel Routes */}
        <Route path='/doctor' element={<DoctorRoute><DoctorLayout/></DoctorRoute>}>
          <Route index element={<DocDashboard/>}/>
          <Route path='appointments' element={<DocAppointments/>}/>
          <Route path='profile' element={<DocProfile/>}/>
        </Route>
      </Routes>

      <Footer/>
     </div>
  )
}

export default App
