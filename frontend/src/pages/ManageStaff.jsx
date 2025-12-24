import React, { useEffect, useRef, useState } from "react";
import { CircleX  } from "lucide-react"; // settings icon from lucide-react
const ConfirmPopup  = React.lazy(()=>import( "../components/ConfirmPopup"));


export default function ManageStaff() {
  const [events, setEvents] = useState([
    { id: 1, name: "aman", date: "2025-09-25" },
    { id: 2, name: "abhi", date: "2025-10-05" },
    { id: 3, name: "ravi", date: "2025-10-05" },
    { id: 4, name: "devraj", date: "2025-10-05" },
    { id: 5, name: "mayank", date: "2025-10-05" },
    { id: 6, name: "krish", date: "2025-10-05" },
    { id: 7, name: "saksam", date: "2025-10-05" },
    { id: 8, name: "chetan", date: "2025-10-05" },
  ]);

  const [activeMenu, setActiveMenu] = useState(null); // which event’s settings menu is open
  const menuRef = useRef();

  useEffect(()=>{
 function handleClickOutside(event){
    if(activeMenu &&
        menuRef.current &&
        !menuRef.current.contains(event.target)
    ){
        console.log(event.target)
        console.log(menuRef.current.contains(event.target))
        setActiveMenu(null);
    }
 }

 document.addEventListener('mousedown',handleClickOutside);

 return ()=>{
    document.removeEventListener('mousedown',handleClickOutside)
 }

  },[activeMenu,setActiveMenu])

const [popup,setPopup] = useState(null);



  //  remove
  const handleRemove = (id) => {
console.log("remove")
  };

  return (
    <div className=" mx-auto bg-white shadow-md rounded-lg p-6 mt-6 relative">
      <div className="flex justify-between items-baseline mb-3">
      <h2 className="text-xl font-semibold"> Staff List</h2>

         {/* Add Event Button */}
        <button
          onClick={() => {"<NewEvent />"}}
          className="shadow-md border border-gray-500  text-zinc-700 px-4 py-2 rounded hover:bg-gray-200 transition"
        >
            ➕ Add New Staff
        </button>
  
      </div>

      {/* Event List */}
      {events.length > 0 ? (
        <ul className="space-y-2">
          {events.map((event) => (
            <li
            
              key={event.id}
              className="flex h-20 justify-between items-center  bg-gray-100 px-4 py-2 rounded relative cursor-pointer "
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
        message={"Are you sure you wants to remove krish "}
        onConfirm={()=>{
         handleRemove();
          setPopup(null);
        }}
        onCancel={()=>{setPopup(null)}} />
      )}
     
    </div>
  );
}
