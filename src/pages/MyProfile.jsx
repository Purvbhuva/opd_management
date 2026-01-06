import React, { useState } from 'react';
// Assuming 'assets' is a module containing the profile picture source
import { assets } from "../assets/assets";

const MyProfile = () => {
  // State from previous step
  const [userData, setUserData] = useState({
    name: "Edward Vincent",
    image: assets.profile_pic,
    email: 'richardjameswap@gmail.com',
    phone: '+1 123 456 7890',
    address: {
      line1: "57th Cross, Richmond ",
      line2: "Circle, Church Road, London"
    },
    gender: 'Male',
    dob: '2000-01-20'
  });

  // State to control View vs. Edit Mode (from image 2)
  const [isEdit, setIsEdit] = useState(false);

  // General handler for updating top-level fields (name, email, phone, gender, dob)
  const handleChange = (e, field) => {
    setUserData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  // Handler for nested address fields
  const handleAddressChange = (e, line) => {
    setUserData(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [line]: e.target.value // line will be 'line1' or 'line2'
      }
    }));
  };

  // Function to simulate saving (e.g., sending data to a server)
  const handleSave = () => {
    // Here you would typically send userData to an API
    console.log("Saving user data:", userData);
    setIsEdit(false);
  };

  return (
    // Outer container for centering and background
    <div className="flex justify-center bg-gray-50 p-8 min-h-screen">
      <div className="bg-white p-6 md:p-10 rounded-xl shadow-lg w-full max-w-2xl">
        
        <div className="flex flex-col items-center border-b pb-6 mb-6">
          <img 
            src={userData.image} 
            alt="Profile" 
            className="w-24 h-24 rounded-full object-cover mb-4" 
          />
          
          <div className="text-center w-full">
            {isEdit ? (
              <input
                type="text"
                value={userData.name}
                onChange={(e) => handleChange(e, 'name')}
                className="text-2xl font-bold border-b border-gray-300 w-full text-center focus:outline-none"
              />
            ) : (
              <h1 className="text-2xl font-bold text-gray-800">{userData.name}</h1>
            )}
          </div>
        </div>
        
        <div className="mb-8">
          <h2 className="text-xs font-semibold tracking-widest text-gray-500 mb-4 border-b pb-1">CONTACT INFORMATION</h2>
          
          <div className="grid grid-cols-2 gap-y-4 text-sm">
            <p className="font-medium text-gray-700">Email id:</p>
            {isEdit ? (
              <input 
                type="email" 
                value={userData.email} 
                onChange={(e) => handleChange(e, 'email')} 
                className="text-blue-600 border-b border-gray-300 focus:outline-none"
              />
            ) : (
              <p className="text-blue-600">{userData.email}</p>
            )}

            <p className="font-medium text-gray-700">Phone:</p>
            {isEdit ? (
              <input 
                type="text" 
                value={userData.phone} 
                onChange={(e) => handleChange(e, 'phone')} 
                className="text-gray-900 border-b border-gray-300 focus:outline-none"
              />
            ) : (
              <p className="text-gray-900">{userData.phone}</p>
            )}

            <p className="font-medium text-gray-700">Address:</p>
            <div>
              {isEdit ? (
                <div className="flex flex-col space-y-1">
                  <input 
                    onChange={(e) => handleAddressChange(e, 'line1')} 
                    value={userData.address.line1}
                    className="border-b border-gray-300 focus:outline-none"
                  />
                  <input 
                    onChange={(e) => handleAddressChange(e, 'line2')} 
                    value={userData.address.line2}
                    className="border-b border-gray-300 focus:outline-none"
                  />
                </div>
              ) : (
                <p className="text-gray-900">
                  {userData.address.line1}
                  <br /> 
                  {userData.address.line2}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xs font-semibold tracking-widest text-gray-500 mb-4 border-b pb-1">BASIC INFORMATION</h2>
          
          <div className="grid grid-cols-2 gap-y-4 text-sm">
            {/* Gender */}
            <p className="font-medium text-gray-700">Gender:</p>
            {isEdit ? (
                <select 
                    value={userData.gender}
                    onChange={(e) => handleChange(e, 'gender')}
                    className="text-gray-900 border-b border-gray-300 focus:outline-none bg-white"
                >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>
            ) : (
                <p className="text-gray-900">{userData.gender}</p>
            )}

            <p className="font-medium text-gray-700">Birthday:</p>
            {isEdit ? (
              <input
                type="date"
                value={userData.dob}
                onChange={(e) => handleChange(e, 'dob')}
                className="max-w-32 bg-gray-100 border border-gray-300 rounded-md p-1 text-gray-900 focus:outline-none"
              />
            ) : (
              <p className="text-gray-900">{userData.dob}</p>
            )}
          </div>
        </div>

        <div className="mt-10">
          {isEdit ? (
            <button 
              onClick={handleSave} 
              className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-full shadow-md hover:bg-blue-700 transition"
            >
              Save Information
            </button>
          ) : (
            <button 
              onClick={() => setIsEdit(true)} 
              className="border border-gray-400 text-gray-800 font-semibold py-2 px-6 rounded-full hover:bg-gray-50 transition"
            >
              Edit
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default MyProfile;