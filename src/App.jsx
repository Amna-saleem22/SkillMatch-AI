// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ResumeBuilder from './pages/ResumeBuilder'
import Templates from './pages/Templates'
import MyResumes from './pages/MyResumes'
import NotFound from './pages/NotFound'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />

        <div className="app-shell__content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/builder" element={<ResumeBuilder />} />
            <Route path="/builder/:resumeId" element={<ResumeBuilder />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/my-resumes" element={<MyResumes />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App