
import './App.css'
import Login from './pages/Login'
import AdminPanel from './pages/AdminPanel'
import {ToastContainer} from 'react-toastify'
import { Route, Routes } from 'react-router-dom'
import AdminProtectWrapper from './ProtectedWrapper/AdminProtectWrapper'
import EventUsers from './pages/EventUsers'

function App() {

  return (
    <>
    <Routes>
      <Route path='/login' element={<Login />} />

    <Route  element={<AdminProtectWrapper/>} >

     <Route path='/admin' element={<AdminPanel />} />
     <Route path='/admin/event-participant' element={<EventUsers />} />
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
