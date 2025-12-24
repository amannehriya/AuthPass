import React, { useEffect, useRef, useState } from "react";
import { Settings } from "lucide-react"; // settings icon from lucide-react
import { useNavigate } from "react-router-dom";

export default function Event() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([
    { id: 1, name: "React Workshop", date: "2025-09-25" },
    { id: 2, name: "Hackathon", date: "2025-10-05" },
    { id: 3, name: "Hackathon", date: "2025-10-05" },
    { id: 4, name: "Hackathon", date: "2025-10-05" },
    { id: 5, name: "Hackathon", date: "2025-10-05" },
    { id: 6, name: "Hackathon", date: "2025-10-05" },
    { id: 7, name: "Hackathon", date: "2025-10-05" },
    { id: 8, name: "Hackathon", date: "2025-10-05" },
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



  // Delete event
  const handleDelete = (id) => {
    console.log("delete")
     setActiveMenu(null);
  };

  // Update event
  const handleUpdate = (id) => {
console.log("update")
  };

  return (
    <div className=" mx-auto bg-white shadow-md rounded-lg p-6 mt-6 relative">
      <div className="flex justify-between items-end  mb-4">
        <h2 className="text-xl font-semibold   "> Event List</h2>
        <button
          onClick={() => {"<NewEvent />"}}
          className="shadow-md border  border-gray-500  text-zinc-700 px-4 py-2 rounded hover:bg-gray-200 transition"
        >
            ➕ Create New Event
        </button>

</div>
      
      {/* Event List */}
      {events.length > 0 ? (
        <ul className="space-y-2">
          {events.map((event) => (
            <li
            
              key={event.id}
              onClick={()=>navigate('event-detail')}
              className="flex h-20 justify-between items-center hover:scale-105 transition-all duration-100 hover:bg-zinc-200  bg-gray-100 px-4 py-2 rounded relative cursor-pointer "
            >
              {/* Event info */}
              <div>
                <span className="font-medium">{event.name}</span>
                <span className="text-gray-500 text-sm ml-2">{event.date}</span>
              </div>

              {/* Settings icon */}
              <div className="relative" >
                <Settings
                  className="w-5 h-5 cursor-pointer text-gray-600 hover:text-gray-800"
                  onClick={() =>
                    setActiveMenu(activeMenu === event.id ? null : event.id)
                  }
                />

                {/* Dropdown menu */}
                {activeMenu === event.id && (
                  <div ref={menuRef} className="absolute  right-0 mt-2 bg-white border rounded shadow-lg z-10 w-24">
                    <button
                      onClick={() => handleUpdate(event.id)}
                      className="block w-full text-left px-3 py-1 hover:bg-gray-100 text-sm"
                    >
                      ✏️ Update
                    </button>
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="block w-full text-left px-3 py-1 hover:bg-gray-100 text-sm text-red-500"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500">No past events found.</p>
      )}

      {/* Add Event Button
      <div className="mt-6 text-center">
        
      </div> */}

     
    </div>
  );
}
