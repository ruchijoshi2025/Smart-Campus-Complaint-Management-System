import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import About from "./pages/About"
import Workflow from "./pages/Workflow"
import Contact from "./pages/Contact"
import Login from "./pages/Login"
import Register from "./pages/Register"


function App() {
  return (
    <>
    <Navbar />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/workflow" element={<Workflow />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/departments" element={<Departments />} />
      </Routes>
    </BrowserRouter>
    <Footer />
    </>
  );
}

export default App