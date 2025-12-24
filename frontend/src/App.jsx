
import './App.css'
import Login from './pages/Login'
import AdminPanel from './pages/AdminPanel'
import {ToastContainer} from 'react-toastify'
import { Route, Routes } from 'react-router-dom'
import AdminProtectWrapper from './ProtectedWrapper/AdminProtectWrapper'
import EventUsers from './pages/EventUsers'
import EventDetail from './pages/EventDetail'
import ImageCropper from './pages/ImageCropper'
import BuyPass from './pages/BuyPass'
import EventDetailUser from './pages/EventDetailUser'
import StaffQRScanner from './pages/StaffQRScanner'
function App() {

// Example usage:
const event = {
  name: "Tech Innovation Summit 2025",
  tagline: "Discover the future of technology 🚀",
  date: "25th November 2025",
  time: "10:00 AM - 5:00 PM",
  location: "Delhi Convention Center",
  description:
    "Join leading innovators, entrepreneurs, and tech enthusiasts for a day of insights, networking, and product showcases. Experience workshops on AI, Blockchain, IoT, and more!",
  image:
    "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1470",
  passes: [
    { type: "Regular", price: 500 },
    { type: "VIP", price: 1000 },
    { type: "Student", price: 300 },
  ],
  organizer: "Tech Community India",
};


  return (
    <>
    <Routes>
      <Route path='/login' element={<Login />} />
      <Route path='/buypass' element={<BuyPass event={event} />} />
      <Route path='/eventId' element={<EventDetailUser  event={event}/>} />
      <Route path='/staff/scanqr' element={<StaffQRScanner/>} />
      
      
    <Route  element={<AdminProtectWrapper/>} >

     <Route path='/admin' element={<AdminPanel />} />
     <Route path='/admin/event-participant' element={<EventUsers />} />
     <Route path='/admin/event-detail' element={<EventDetail />} />
     <Route path='/image-crop' element={<ImageCropper />} />
    </Route>
      
        
     
     

 
     



    </Routes>

      <ToastContainer position='top-right'
      autoClose={500}
      limit={3}
      hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    
    </>
  )
}

export default App
