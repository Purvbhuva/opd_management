import React from "react";
import { assets } from "../assets/assets"; 

function Footer() {
  return (
    
    <div className="md:mx-10 bg-white text-[#52525B] ">

      <div className="flex flex-col sm:grid sm:grid-cols-[3fr_1.5fr_1.5fr] gap-14 pt-10 pb-4 text-sm max-w-7xl mx-auto">
        
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <img src={assets.logo} alt="Prescripto Logo" className="h-6" /> 
          </div>
          
          <p className="text-sm leading-relaxed max-w-md">
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </div>

        <div className="space-y-4">
          <p className="text-base font-semibold text-gray-800 uppercase mb-4 dark:text-white">COMPANY</p>
          <ul className="space-y-2">
            <li className="hover:text-gray-900 cursor-pointer">Home</li>
            <li className="hover:text-gray-900 cursor-pointer">About us</li>
            <li className="hover:text-gray-900 cursor-pointer">Contact us</li>
            <li className="hover:text-gray-900 cursor-pointer">Privacy policy</li>
          </ul>
        </div>

        <div className="space-y-4">
          <p className="text-base font-semibold text-gray-800 uppercase mb-4 dark:text-white">GET IN TOUCH</p>
          <ul className="space-y-2">
            <li>5649494141</li>
            <li>gmail@gmail.com</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto">
        <hr className="my-8 border-gray-200 dark:border-gray-700" /> 
        
        <p className="text-center text-xs py-4 text-gray-600 dark:text-gray-500">
          Copyright &copy; 2025 fsdgfsd - All Right Reserved.
        </p>
       
      </div>
    </div>
  );
}

export default Footer;