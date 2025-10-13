import React, { useEffect, useRef, useState } from "react";
import { CircleX  } from "lucide-react"; // settings icon from lucide-react
import { useNavigate } from "react-router-dom";
const ConfirmPopup  = React.lazy(()=>import( "../components/ConfirmPopup"));


export default function ManagePasses() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([
    { id: 1, name: "aman", date: "2025-09-25" },
    { id: 2, name: "abhi", date: "2025-10-05" },
    { id: 3, name: "ravi", date: "2025-10-05" },
    { id: 4, name: "devraj", date: "2025-10-05" },
    { id: 5, name: "mayank", date: "2025-10-05" },
    { id: 6, name: "krish", date: "2025-10-05" },
    { id: 7, name: "saksam", date: "2025-10-05" },
    { id: 8, name: "chetan", date: "2025-10-05" },
    { id: 8, name: "chetan", date: "2025-10-05" },
    { id: 8, name: "chetan", date: "2025-10-05" },
  ]);

const [popup,setPopup] = useState(null);



  //  remove
  const handleRemove = (id) => {
console.log("remove")
  };

  return (
    <div className=" mx-auto bg-white shadow-md rounded-lg p-6 mt-6 ">
      <h2 className="text-xl font-semibold mb-4 text-center"> Event List</h2>

      {/* Event List */}
      {events.length > 0 ? (
        <ul className="space-y-2">
          {events.map((event) => (
            <li
            
              key={event.id}
              onClick={()=>navigate('event-participant')}
              className="flex h-20 justify-between items-center hover:scale-105 transition-all duration-100 hover:bg-zinc-200 bg-gray-100 px-4 py-2 rounded relative cursor-pointer "
            >
              {/* Event info */}
              <div>
                <span className="font-medium">{event.name}</span>
                <span className="text-gray-500 text-sm ml-2">{event.date}</span>
              </div>

              {/* Settings icon */}
              <div className="relative" >
                <CircleX 
                  className="w-5 h-5 cursor-pointer text-gray-600 hover:text-gray-800"
                  onClick={() => setPopup(event)
                  }
                />

              
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500">No Staffs you have.</p>
      )}

    
      {popup && (
        <ConfirmPopup
        message={"Are you sure you wants to remove all the data of this events  "}
        onConfirm={()=>{
         handleRemove();
          setPopup(null);
        }}
        onCancel={()=>{setPopup(null)}} />
      )}
     
    </div>
  );
}
