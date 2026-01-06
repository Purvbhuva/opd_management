import React, { useContext } from 'react';
import { AppContext } from "../context/AppContext";
import { doctors as ASSET_DOCTORS_DATA } from "../assets/assets";





const useMockContext = () => ({ doctors: ASSET_DOCTORS_DATA });
;

const MyAppointments = () => {
    const { doctors } = useMockContext(); 

    return (
        <div className="p-4 md:p-8 bg-white min-h-screen">
            <p className="text-2xl font-semibold text-gray-800 mb-6">My appointments</p>

            <div className="flex flex-col">
               
                {doctors.slice(0, 3).map((item, index) => (
                    <div 
                        key={item._id || index} 
                        className="grid grid-cols-[1fr_2fr_1fr] gap-4 sm:gap-6 py-4 md:py-6 border-b border-gray-200 last:border-b-0 items-center"
                    >
                        <div className="flex items-center justify-center">
                            <img 
                                className="w-24 h-24 md:w-32 md:h-32 rounded-lg object-cover" 
                                src={item.image} 
                                alt={item.name} 
                            />
                        </div>

                        <div className="flex flex-col text-sm text-gray-700">
                            <p className="text-lg font-semibold text-neutral-800">{item.name}</p>
                            
                            <p className="text-zinc-600 mb-2">{item.speciality}</p>

                            <p className="text-zinc-700 font-medium mt-1">Address:</p>
                            
                            <p className="text-xs">{item.address.line1}</p>
                            <p className="text-xs mb-3">{item.address.line2}</p>
                            
                            <p className="text-xs mt-1">
                                <span className="text-sm text-neutral-700 font-medium">Date & Time: </span>
                                25, July, 2024 | 8:30 PM 
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 justify-end h-full">
                            <button className="py-2 px-4 border border-gray-300 rounded-md text-gray-700 text-sm hover:bg-gray-50 transition">
                                Pay Online
                            </button>
                            <button className="py-2 px-4 border border-gray-300 rounded-md text-gray-700 text-sm hover:bg-red-50 hover:text-red-600 transition">
                                Cancel appointment
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyAppointments;