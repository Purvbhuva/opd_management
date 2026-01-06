import React from 'react';
import { assets } from '../assets/assets';



const Contact = () => {
  const contactImage = null; 
  return (
    <div className="flex justify-center bg-white p-8 sm:p-16 lg:p-20">
      <div className="w-full max-w-6xl">
     
        <h2 className="text-3xl font-normal text-gray-800 text-center mb-12 tracking-widest uppercase">
          CONTACT US
        </h2>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          <div className="flex-1 min-w-0">
            <div className="aspect-video w-full h-full min-h-[300px] bg-gray-100 flex items-center justify-center relative overflow-hidden shadow-lg">
              
              
                  <p className="text-gray-500 text-center italic">
                   <img 
                  src={assets.contact_image} 
                  alt="Contact Visual" 
                  className="w-full h-full object-cover" 
                />
                  </p>
                  
             
            </div>
          </div>
          
          <div className="flex-1 flex flex-col justify-between space-y-10 min-w-0">
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                OUR OFFICE
              </h3>
              <p className="text-gray-600">54709 Willms Station</p>
              <p className="text-gray-600">Suite 350, Washington, USA</p>
              <p className="pt-2 text-gray-600">Tel: (415) 555-0132</p>
              <p className="text-gray-600">Email: greatstockdev@gmail.com</p>
            </div>

          

          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;