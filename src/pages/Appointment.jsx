import React, { useContext, useEffect, useMemo, useState } from "react";

import { useParams } from "react-router-dom";

import { AppContext } from "../context/AppContext";
import { PatientAPI, OPDAPI } from "../services/api";

import { assets } from "../assets/assets";

const Appointment = ()=> {

  const { docId } = useParams();
  const { doctors, user } = useContext(AppContext);
  const daysOfWeek = ['sun','mon','tue','wed','thu','fri','sat']

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState('');
  const [booking, setBooking] = useState(false)
  const [msg, setMsg] = useState('')

  // Minimal patient fields for booking
  const [patient, setPatient] = useState({
    PatientName: '',
    MobileNo: '',
    Age: '',
    Gender: 'Male'
  })

  const fetchDocInfo = async () => {
    const docInfo = doctors.find(doc => doc._id === docId);
    setDocInfo(docInfo);
  };

    const getavailableSlots = async () => {
    setDocSlots([]);

    //current date

    let today = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);

      currentDate.setDate(today.getDate()+i);

      //end time

      let endTime = new Date();

      endTime.setDate(today.getDate()+i);

      endTime.setHours(21, 0, 0, 0);

      //hours

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );

        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);

        currentDate.setMinutes(0);
      }

      let timeSlots = [];

      while (currentDate < endTime) {
        let fromattedTime = currentDate.toLocaleTimeString([], {hour: '2-digit',minute: '2-digit',});

        //add slot to array

        timeSlots.push({
          datetime: new Date(currentDate),

          time: fromattedTime,
        });

        //increment current time by 30 min

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      setDocSlots(prev => ([...prev, timeSlots]));
    }
  };

    useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

 useEffect(() => {
    getavailableSlots();
  }, [docInfo]);


  useEffect(() => {
    console.log(docSlots);
  }, [docSlots]);

  const selectedDateTime = useMemo(()=>{
    if (!docSlots.length || !docSlots[slotIndex] || !slotTime) return null
    const slot = docSlots[slotIndex].find(s => s.time === slotTime)
    return slot?.datetime || null
  }, [docSlots, slotIndex, slotTime])

  const onBook = async ()=>{
    if (!selectedDateTime || !patient.PatientName) return
    setBooking(true); setMsg('')
    try{
      const createdPatient = await PatientAPI.create({
        ...patient,
        RegistrationDateTime: new Date().toISOString(),
      })
      const createdOpd = await OPDAPI.create({
        OPDNo: '',
        OPDDateTime: selectedDateTime.toISOString(),
        IsFollowUpCase: false,
        RegistrationFee: docInfo.fees || 0,
        Description: `Online booking with ${docInfo.name}`,
        PatientID: createdPatient.PatientID,
        TreatedByDoctorID: docInfo._id,
        UserID: user?.email || 'guest',
        Status: 'Pending'
      })
      setMsg(`Booked OPD #${createdOpd.OPDID} on ${selectedDateTime.toLocaleString()}`)
    }catch(e){
      setMsg(e?.message || 'Failed to book appointment')
    }finally{
      setBooking(false)
    }
  }

  return docInfo &&(
    
      <div>
        {/* ------------Doctors Detail-----------------*/}

        <div className="flex flex-col sm:flex-row gap-4">
          <div>
            <img
              className="bg-blue-600 w-full sm:max-w-72 rounded-lg"
              src={docInfo.image}
              alt=""
            />
          </div>

          <div className="flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx:2 sm:mx-0 mt-[-80px] sm:mt-0">
            {/* name dig info */}

            <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
              {docInfo.name} <img src={assets.verified_icon} />
            </p>

            <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
              <p>
                {docInfo.degree}-{docInfo.speciality}
              </p>

              <button className="py-0.5 px-2 border text-xs rounded-full">
                {docInfo.experience}
              </button>
            </div>

            {/*doc about */}

            <div>
              <p className="flex items-center gap-1 text-sm mt-3 text-gray-900 font-medium">
                About <img src={assets.info_icon} />
              </p>

              <p className="text-sm mt-1 text-gray-500 max-w-[-700px]">
                {docInfo.about}
              </p>
            </div>

            <p className="text-gray-500 font-medium mt-4 ">
              Appointment fee:{" "}
              <span className="text-gray-600">{docInfo.fees}</span>Rs
            </p>
          </div>
        </div>

        {/** Booking slot */}
        <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
          <p>Booking slot</p>
          <div className="flex gap-3 items-center w-ful overflow-x-scroll mt-4">
            {
              docSlots.length && docSlots.map((item,index)=>(
                <div onClick={()=>setSlotIndex(index)} key={index} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex===index?'bg-blue-600 text-white':'border border:gray'}`}>
                  <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                  <p>{item[0] && item[0].datetime.getDate()}</p>
                </div>
              ))
            }
          </div>

        </div>

        <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
          {docSlots.length && docSlots[slotIndex].map((item,index)=>(
            <p onClick={()=>setSlotTime(item.time)} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time===slotTime?'bg-blue-600 text-white':'border border:gray'}`} key={index}>
              {item.time.toLowerCase()}
            </p>
          ))}
        </div>
        
        {/* Patient quick form */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white p-4 rounded-lg border">
          <div>
            <p className="text-xs text-gray-600 mb-1">Full Name</p>
            <input className="w-full border rounded px-3 py-2" value={patient.PatientName} onChange={(e)=>setPatient({...patient, PatientName:e.target.value})} placeholder="Patient Name" />
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-1">Mobile No</p>
            <input className="w-full border rounded px-3 py-2" value={patient.MobileNo} onChange={(e)=>setPatient({...patient, MobileNo:e.target.value})} placeholder="Mobile" />
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-1">Age</p>
            <input className="w-full border rounded px-3 py-2" value={patient.Age} onChange={(e)=>setPatient({...patient, Age:e.target.value})} placeholder="Age" />
          </div>
          <div>
            <p className="text-xs text-gray-600 mb-1">Gender</p>
            <select className="w-full border rounded px-3 py-2" value={patient.Gender} onChange={(e)=>setPatient({...patient, Gender:e.target.value})}>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button disabled={!selectedDateTime || !patient.PatientName || booking} onClick={onBook} className={`bg-blue-600 text-white text-sm font-medium px-6 py-3 rounded-full ${(!selectedDateTime || !patient.PatientName || booking) ? 'opacity-50 cursor-not-allowed':''}`}>
            {booking? 'Booking...' : 'Book Appointment'}
          </button>
          {selectedDateTime && <span className="text-sm text-gray-600">Selected: {selectedDateTime.toLocaleString()}</span>}
        </div>
        {msg && <p className={`mt-2 text-sm ${msg.startsWith('Booked')? 'text-green-700':'text-red-600'}`}>{msg}</p>}
      </div>
    
  );
}

export default Appointment;
