import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Trusted from './components/Trusted';
import Services from './components/Services';
import Work from './components/Work';
import Teams from './components/Teams';
import Contactus from './components/Contactus';
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer';

const App = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light');
  return (
    <div className='dark:bg-black relative flex flex-col gap-5'  >
      <Toaster />
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <Trusted />
      <Services />
      <Work />
      <Teams />
      <Contactus />
      <Footer theme={theme} />
    </div>

  )
}

export default App