import React from 'react'
import { company_logos } from '../assets/assets'
import { motion } from "motion/react"

const Trusted = () => {
    return (
        <motion.div 
        initial={{ opacity: 0 ,y:30 }}
        whileInView={{ opacity: 1,y:0 }}
        transition={{ duration: 0.5 }} 
        viewport={{once:true}}
        className='flex flex-col gap-10 items-center dark:text-white/80 text-gray-700'>
            <motion.h3 
                initial={{ opacity: 0 ,y:20 }}
                whileInView={{ opacity: 1,y:0 }}
                transition={{ duration: 0.5 }} 
                viewport={{once:true}}
            className='font-semibold'>Trusted by Leading Companies</motion.h3>
            <motion.div 
                initial="hidden"
                whileInView="visible"
                transition={{ staggerChildren:0.2 }} 
                viewport={{once:true}}
            className='flex items-center justify-center flex-wrap gap-10'>
                {company_logos.map((logo, index) => (
                <motion.img
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 }
                    }}
                    transition={{duration:0.4}}
                    key={index} src={logo} alt="" className='max-h-5 dark:drop-shadow-xl' />
            ))}
            </motion.div>
        </motion.div>
    )
}

export default Trusted