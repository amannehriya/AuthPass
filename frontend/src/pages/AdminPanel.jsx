// File: src/App.jsx
import React, { Suspense, useRef, useState } from "react";
import { Menu, LogOut, Users, QrCode, CalendarDays, BarChart3 ,Settings} from "lucide-react";
import Loading from "../utills/Loading";
const AdminSettings = React.lazy(()=>import("./AdminSettings"));
const ADashboard = React.lazy(()=>import("./ADashboard")) ;
const ManagePasses = React.lazy(()=> import("./ManagePasses"));
const Events = React.lazy( ()=>import("./Events"));
const ManageUsers =  React.lazy(()=>import("./ManageStaff"));

export default function AdminPanel() {
  const [open, setOpen] = useState(true);
  let [select,setselect] = useState('Dashboard');


  const menuItems = [
    { title: "Dashboard", icon: <BarChart3 size={20}  /> },
    { title: "Manage Passes", icon: <QrCode size={20} /> },
    { title: "Events", icon: <CalendarDays size={20} /> },
    { title: "Staffs",icon: <Users size={20} /> },
    { title: "Setting",icon: <Settings size={20} /> },
  ];

  const togglemenu = (title)=>{
      setselect(title)
     
  }

  return (
    <div className=" sm:flex  h-screen  bg-gray-100 text-gray-800 sm:overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${open ? "sm:w-60" : "sm:w-20"
          } bg-black border-r   transition-all  top-0 sm:relative  duration-300 shadow-sm flex sm:block    `}
      >
        <div className=" hidden h-[8%] sm:flex items-center justify-between p-4">
          <h1 className={`text-xl font-bold ${!open && "hidden"}`}>Admin</h1>
          <button onClick={() => setOpen(prev => !prev)}>
            <Menu className="cursor-col-resize" />
          </button>
        </div>

        <nav className="mt-4 flex fixed z-50 -top-4 sm:relative justify-between sm:block bg-yellow-300 w-full sm:h-[90%] ">
          {menuItems.map((item) => (
            <div
              onClick={()=>togglemenu(item.title)}
              key={item.title}
              className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100 transition"
            >
              {item.icon}
              {open && <span className={`hidden sm:inline  text-sm font-medium`} >
                {item.title}
              </span>}
            </div>
          ))}
          <button className="   items-center gap-2 p-2 text-gray-600 hover:text-red-600 transition hidden sm:flex">
            <LogOut size={20} /> {open && <span className="hidden sm:inline-block">Logout</span>}
          </button>
        </nav>


      </aside>

      {/* Main Content */}
      <main className="flex-1 mt-10 sm:mt-0 p-6 bg-red-400 sm:overflow-scroll ">

      <Suspense fallback={<Loading/>}>
        
      {(select =='Dashboard'  ) &&  <ADashboard />}
      {(select =="Manage Passes") &&   <ManagePasses />}
      {(select =='Events') &&   <Events />}
      {(select =='Staffs') &&   <ManageUsers />}
      {(select =='Setting') &&   <AdminSettings />}

      </Suspense>

      </main>
    </div>
  );
}
