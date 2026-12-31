import Footer from './components/Footer'
import Navbar from './components/Navbar'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Workflow from './pages/Workflow'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import Departments from './pages/Departments'
import StudentDashboard from './pages/StudentDashboard'

function App() {
  return (
    <>
    <Navbar />
  
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/workflow" element={<Workflow />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/studentDashboard" element={<StudentDashboard/>} />
      </Routes>
    
    <Footer />
    </>
  )
}

export default App