import React, {useEffect, useState} from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Projects from './components/Projects'
import Login from './components/Login'
import Signup from './components/Signup'
import { setToken } from './services/api'

function App(){
  const [token,setTok] = useState(localStorage.getItem('token'));
  useEffect(()=>{ setToken(token); }, [token]);
  return (
    <BrowserRouter>
      <nav className="p-4 bg-gray-800 text-white">
        <Link to="/" className="mr-4">Home</Link>
        <Link to="/projects">Projects</Link>
      </nav>
      <Routes>
        <Route path="/" element={<div className="p-4">Welcome</div>} />
        <Route path="/login" element={<Login setToken={setTok} />} />
        <Route path="/signup" element={<Signup setToken={setTok} />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  )
}
export default App