import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'

import { 
  Owners,
  Business, 
  Footer, 
  Hero, 
  Navbar, 
  Testimonials
} from './components'
import Login from './pages/Login' 
import CRM from './crm/CRM'   // Ispravljena putanja!

import styles from './style'

const Home = () => (
  <>
    <div className={`bg-primary ${styles.flexStart}`}>
      <div className={`${styles.boxWidth}`}>
        <Hero/>      
      </div>
    </div>
    <div className={`bg-primary ${styles.paddingX} ${styles.flexStart}`}>
      <div className={`${styles.boxWidth}`}>
        <Business/>
        <Owners/>
        <Testimonials/>
        <Footer/>     
      </div>
    </div>
  </>
)

// Wrapper za Router da bismo koristili useLocation
const AppContent = () => {
  const location = useLocation()
  const showNavbar = location.pathname !== '/crm' // Navbar se NE prikazuje na CRM strani

  return (
    <div className='bg-primary w-full overflow-hidden'>
      {showNavbar && (
        <div className={`${styles.paddingX} ${styles.flexCenter}`}>
          <div className={`${styles.boxWidth}`}>
            <Navbar/>
          </div>
        </div>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/crm" element={<CRM />} />
      </Routes>
    </div>
  )
}

const App = () => (
  <Router>
    <AppContent />
  </Router>
)

export default App
