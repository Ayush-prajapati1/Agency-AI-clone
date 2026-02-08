import React from 'react'
import Tittle from './Tittle'
import { teamData } from '../assets/assets'
import { motion } from 'motion/react'

const Teams = () => {
  return (
    <motion.div
        initial="hidden"
        whileInView="visible"
      
        viewport={{once:true}}      
         className='flex flex-col items-center gap-5 px-4 text-gray-800 dark:text-white mt-20'>
        <Tittle tittle='Meet the team' desc='Get to know the talented individuals behind our success.'   />

       <div className='  flex-row  grid  grid-cols-4 gap-6 w-full max-w-5xl '>
        {teamData.map((team,index)=>(
           < motion.div 
           initial="hidden"
           whileInView="visible"
           variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
        }}
        transition={{ duration: 0.4,delay: index * 0.2 }}
        viewport={{ once: true }}
           
           key={index} className='flex  items-center gap-4 dark:bg-gray-800 rounded-2xl p-4 border border-gray-300 dark:border-gray-200 hover:scale-105 transition-transform duration-200'>
                <img src={team.image} alt={team.name} className='w-15 h-15 rounded-full object-cover' />
               <div className='flex flex-col'> <h3 className='font-bold'>{team.name}</h3>
                <p className='text-gray-400 opacity-60'>{team.title}</p></div>
            </motion.div>
        ))}
       </div>

    </motion.div>
  )
}

export default Teams