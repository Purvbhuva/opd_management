import React, { useContext, useState } from 'react'
import {assets} from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

function Navbar() {

  //here we use hook for navigation
  const navigate = useNavigate();

  const[showMenu, setShowMenu] = useState(false)
  const { isLoggedIn, logout, isAdmin } = useContext(AppContext)

  return (
    <div className='flex item-center justify-between text-sm py-4 border-b border-b-gray-400'>
      <img onClick={()=>navigate('/')} className='w-44 cursor-pointer ' src={assets.logo} alt=''/>

      <ul className='hidden md:flex items-start gap-5 font-medium'>

        <NavLink to='/'>
            <li className='py-1'>
                HOME
            </li>
            <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto'/>
        </NavLink>

         <NavLink to='/doctors'>
            <li className='py-1'>
                ALL DOCTOR
            </li>
            <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden'/>
        </NavLink>

         <NavLink to='/about'>
            <li className='py-1'>
                ABOUT
            </li>
            <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto'/>
        </NavLink>

         <NavLink to='/contact'>
            <li className='py-1'>
                CONTACT
            </li>
            <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto'/>
        </NavLink>
        
        <NavLink to='/doctor'>
            <li className='py-1'>
                DOCTOR
            </li>
            <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto'/>
        </NavLink>

        <NavLink to='/admin'>
            <li className='py-1'>
                ADMIN
            </li>
            <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto'/>
        </NavLink>
      </ul>

      <div className='flex itme-center gap-4'>
        {/* this logic is for when user is logedin then it will show dropdown and not logedin then show that btn */}
        {
          isLoggedIn 
          ?<div className='flex items-center gap-2 cursor-pointer group relative'>
            <img className='w-8 rounded-full' src={assets.profile_pic} alt=''/>
            <img className='w-2.5' src={assets.dropdown_icon} alt=''/>
            
            {/* a div this hover kari atle drop down ave */}
            <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
              <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                {/* aya class use karva thi jyare list upr hover kari atle sej dark thai */}
                <p onClick={()=>navigate('my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                <p onClick={()=>navigate('my-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
                {/* Logout via global context */}
                <p onClick={()=>{logout(); navigate('/')}} className='hover:text-black cursor-pointer'>Logout</p>
              </div>
            </div>
          </div>
          :<button  onClick={()=>navigate('/login')}  className='bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hidden md:block hover:bg-blue-700 transition duration-300'>
              Create account
            </button>
        }
        {/* Doctor & Admin quick access */}
        <button onClick={()=>navigate('/doctor')} className='border border-blue-600 text-blue-600 px-5 py-2 rounded-full font-medium hidden md:block hover:bg-blue-50 transition duration-300'>
          Doctor
        </button>
        <button onClick={()=>navigate('/admin')} className='border border-blue-600 text-blue-600 px-5 py-2 rounded-full font-medium hidden md:block hover:bg-blue-50 transition duration-300'>
          Admin
        </button>
        <img onClick={()=>{setShowMenu(true)}} className='w-6 md:hidden' src={assets.menu_icon}/>
      </div>
    </div>
  )
}

export default Navbar
