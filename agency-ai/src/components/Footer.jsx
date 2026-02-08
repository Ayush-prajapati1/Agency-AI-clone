import React from 'react'
import assets from '../assets/assets'
import { motion } from 'motion/react'

const Footer = ({ theme }) => {
    return (
        <motion.div
        initial={{ opacity: 0 ,y:50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }} 
        viewport={{ once: true }}
         className='mt-20 bg-slate-30 dark:bg-gray-900 pt-10 px-6'>
            <div className=' grid grid-cols-2 gap-20 bg-gray-100  dark:bg-gray-900 p-8'>
                <motion.div
                initial={{ opacity: 0 ,y:30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5,delay:0.2  }} 
                viewport={{ once: true }}
                 className=' flex flex-col justify-between  gap-10'>
                    <img src={theme === 'dark' ? assets.logo_dark : assets.logo} alt="" className='w-30 sm:w-44' />
                    <p className='text-gray-800 dark:text-gray-300 mt-4 max-w-md'

                    >From strategy to execution ,we craft digital solution that move your business forward.</p>
                    <ul className='flex gap-4 mt-4 text-gray-800 dark:text-gray-300'>
                        <li><a href="#hero" className='hover:text-primary' >Home</a></li>
                        <li><a href="#services" className='hover:text-primary'>Services</a></li>
                        <li><a href="#work" className='hover:text-primary'>Our Work</a></li>
                        <li href='#contact' className='hover:text-primary'>Contact us</li>
                    </ul>
                </motion.div>
                <motion.div
                initial={{ opacity: 0 ,y:30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5,delay:0.4  }} 
                viewport={{ once: true }}
                 id='contact'   
                 className='flex flex-col mt-22 gap-6'>
                    <h3 className=' text-gray-800 font-bold dark:text-white bold text-xl '>Subscribe to our newsletter</h3>
                    <p className='  text-gray-600 dark:text-gray-300'> The latest news article are</p>
                    <div className='flex gap-2 max-w-md w-full'>
                        <input type="email" name="" id="" placeholder='Enter tour mail' className=' border border-gray-600 max-w-60  dark:bg-gray-300 p-2 rounded-md w-full mt-2' />
                        <button  className='bg-primary text-white rounded px-2 h-10 mt-2'>Subscribe</button></div>
                </motion.div>
            </div>
            <hr className='border-gray-300 dark:border-gray-600  my-6'/>
           <motion.div
              initial={{ opacity: 0 }}
              whileInView={{opacity:1}}
              transition={{duration:0.5,delay:0.4}}
              viewport={{once:true}}
            className='flex justify-center sm:justify-between flex-wrap text-sm'>
             
          <p className='text-center text-gray-600 dark:text-gray-400'>Copyright 2026 Dummy website &copy; All rights reserved.</p>
          <div className='flex items-center justify-between px-8 gap-4'>
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.instagram_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
           </motion.div>
        </motion.div>
    )
}

export default Footer