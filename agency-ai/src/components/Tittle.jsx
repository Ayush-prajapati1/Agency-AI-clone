import React from 'react'
import { motion } from 'motion/react'

const Tittle = ({tittle,desc}) => {
  return (
    <>
    <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className='text-3xl sm:text-5xl font-medium text-center '>{tittle}</motion.h2>
    <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className='max-w-lg text-center text-gray-600 dark:text-white/75'>{desc}</motion.p>
    </>
    
  )
}

export default Tittle