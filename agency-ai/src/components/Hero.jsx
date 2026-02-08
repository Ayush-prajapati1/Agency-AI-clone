import React from 'react'
import assets from '../assets/assets'
import { motion } from "motion/react"

const Hero = () => {
  return (
    <div id='hero' className='flex flex-col items-center  w-full text-gray-500 gap-6 px-4 py-20' >

      <motion.div 
      initial={{ opacity: 0 ,y:20 }}
      animate={{ opacity: 1,y:0 }}
      transition={{ duration: 0.5,delay:0.7 }} 
      viewport={{once:true}}

      className='inline-flex  items-center overflow-hidden border border-gray-300 dark:border-gray-700 rounded-full p-2 ' >
        <img className='w-20' src={assets.group_profile} alt="" />
        <p className='text-xs font-medium'>  Trusted by 10k+ prople</p>
      </motion.div>


      <motion.h1  
      initial={{ opacity: 0 ,y:20 }}
      animate={{ opacity: 1,y:0 }}
      transition={{ duration: 0.5,delay:0.9 }} 
      viewport={{once:true}}
      
      className='text-10xl md:text-7xl font-bold text-center sm:text-8xl text-wrap max-w-4xl'>Turning Imagination Into <span className='bg-linear-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text'>digital</span> impact. </motion.h1>
      <motion.p
        initial={{ opacity: 0 ,y:20 }} 
        animate={{ opacity: 1,y:0 }}
        transition={{ duration: 0.5,delay:1.1 }} 
        viewport={{once:true}}
      className='text-xl font-medium text-gray-600 dark:text-white/75'>Creating meaningful connections and turning big ideas into interactive digital experiance.</motion.p>
     
     
      <motion.div className='relative'
        initial={{ opacity: 0 ,y:20 }}
        animate={{ opacity: 1,y:0 }}
        transition={{ duration: 0.5,delay:1.4}} 
        viewport={{once:true}}
        >
        <img src={assets.bgImage1} alt="" className='absolute -top-40 -right-40 sm:top-100 sm:-right-70 -z-1 dark:hidden' />
        <img src={assets.hero_img} alt="" className='w-full max-w-6xl' />
      </motion.div>
    </div>
  )
}

export default Hero