import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useLocation, useNavigate } from 'react-router-dom'

const Login = () => {
  // State variables for controlling the form view and input fields
  const [state, setState] = useState('Login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState('user') // 'user' | 'doctor' | 'admin'

  const { loginUser, loginAdmin, loginDoctor } = useContext(AppContext)
  const navigate = useNavigate()
  const location = useLocation()

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    if (state === 'Sign Up') {
      // Placeholder: treat as normal user signup then login
      await loginUser({ email, password })
      navigate('/')
      return
    }
    // Login flow
    if (role === 'admin') {
      await loginAdmin({ email, password })
      const redirectTo = location.state?.from && location.state?.admin ? location.state.from : '/admin'
      navigate(redirectTo, { replace: true })
      return
    }
    if (role === 'doctor') {
      await loginDoctor({ email, password })
      const redirectTo = location.state?.from && location.state?.doctor ? location.state.from : '/doctor'
      navigate(redirectTo, { replace: true })
      return
    }
    await loginUser({ email, password })
    navigate('/')
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form
        onSubmit={onSubmitHandler}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {state === 'Sign Up' ? 'Create Account' : 'Login'}
        </h2>

        {/* Sub-header */}
        <p className="text-gray-600 mb-6">
          Please {state === 'Sign Up' ? 'sign up' : 'log in'} to book appointment
        </p>

        {/* Full Name Input - Only visible for 'Sign Up' state */}
        {state === 'Sign Up' && (
          <div className="mb-4">
            <p className="block text-gray-700 text-sm font-semibold mb-2">Full Name</p>
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your full name"
            />
          </div>
        )}

        {/* Role selector for Login state */}
        {state === 'Login' && (
          <div className="mb-4 bg-gray-50 border rounded-md p-3">
            <p className="text-sm text-gray-700 mb-2">Login as</p>
            <div className="flex items-center gap-6 text-sm">
              <label className="flex items-center gap-2">
                <input type="radio" name="role" value="user" checked={role==='user'} onChange={()=>setRole('user')} />
                <span>User</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="role" value="doctor" checked={role==='doctor'} onChange={()=>setRole('doctor')} />
                <span>Doctor</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="role" value="admin" checked={role==='admin'} onChange={()=>setRole('admin')} />
                <span>Admin</span>
              </label>
            </div>
          </div>
        )}

        {/* Email Input */}
        <div className="mb-4">
          <p className="block text-gray-700 text-sm font-semibold mb-2">Email</p>
          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email"
          />
        </div>

        {/* Password Input */}
        <div className="mb-6">
          <p className="block text-gray-700 text-sm font-semibold mb-2">Password</p>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your password"
          />
        </div>

        {/* Action Button */}
        <div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            {state === 'Sign Up' ? 'Create Account' : 'Login'}
          </button>
        </div>

        {/* Toggle between Sign Up and Login */}
        <p className="text-center text-gray-600 text-sm mt-6">
          {state === 'Sign Up' ? (
            <>
              Already have an account?{' '}
              <a
                href="#"
                onClick={() => setState('Login')}
                className="text-blue-600 hover:underline"
              >
                Login here
              </a>
            </>
          ) : (
            <>
              Don't have an account?{' '}
              <a
                href="#"
                onClick={() => setState('Sign Up')}
                className="text-blue-600 hover:underline"
              >
                Sign Up here
              </a>
            </>
          )}
        </p>
      </form>
    </div>
  )
}

export default Login