import React from 'react'

import assets from '../assets/assets'
import Themetoggle from './Themetoggle'
import { motion } from "motion/react"

const Navbar = ({ theme, setTheme }) => {
    return (
       <motion.div initial={{ opacity: 0 ,y:-50 }} animate={{ opacity: 1,y:0 }} transition={{ duration: 0.6,ease:'easeOut' }} className='flex justify-between items-center px-4 sm:px-12 lg:px-24 py-4 xl:px-40 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70 '>
            <img src={theme === 'dark' ? assets.logo_dark : assets.logo} alt="Logo" className='w-32 sm:w-40' />
             <div className='text-gray-700 dark:text-white gap-5 flex pl-10'>
                <a href="#" className='sm:hover:border-b'>Home</a>
                <a href="#services" className='sm:hover:border-b'>Services</a>
                <a href="#work" className='sm:hover:border-b'>Our Work</a>
                <a href="#contact-us" className='sm:hover:border-b'>Contact Us</a>
             </div>
             <Themetoggle theme={theme} setTheme={setTheme} />
             <div className=''>
                <a href="#contact-us" className='bg-blue-800 rounded-full item-center hover:scale-95 transition-all flex py-2 px-4 gap-2 text-white'>Connect <img src={assets.arrow_icon} width={14} alt="" /></a>
             </div>
        
       </motion.div>
    )
}

export default Navbar