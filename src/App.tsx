import { Route, Routes } from 'react-router-dom'
import './App.css'
import { Home } from './Pages/Home'
import Login from './Pages/Login'

function App() {
  return <div>
    <Routes>
      <Route path='/home' element={<Home />}></Route>
      <Route path="/login" element={<Login />} ></Route>
    </Routes>
  </div >
}

export default App
