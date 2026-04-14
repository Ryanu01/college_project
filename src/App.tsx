import { Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './Pages/Home'
import Login from './Pages/Login'
import Event from './Pages/Events'
import About from './Pages/About'
import Schedule from './Pages/Schedule'

function App() {
  return <div>
    <Routes>
      <Route path='/home' element={<Home />}></Route>
      <Route path="/login" element={<Login />} ></Route>
      <Route path="/events" element={<Event />} ></Route>
      <Route path="/about" element={<About />} ></Route>
      <Route path="/schedule" element={<Schedule />} ></Route>
    </Routes>
  </div >
}

export default App
