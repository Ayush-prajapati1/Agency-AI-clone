import React from 'react'
import assets from '../assets/assets'
import Tittle from './Tittle'
import Servicecard from './Servicecard'
import { motion } from 'motion/react'

const Work = () => {
    const workdata = [
        {
            tittle: 'Mobile app Marketing',
            description: 'Boost your app downloads and user engagement with our expert mobile app marketing strategies.',
            image: assets.work_mobile_app
        },
        {
            tittle: 'e-commerce marketing',
            description: 'Drive sales and grow your online store with our comprehensive e-commerce marketing solutions.',
            image: assets.work_fitness_app
        },
        {
            tittle: 'Dashboard management',
            description: 'Engage your audience and build brand awareness with our strategic social media marketing campaigns.',
            image: assets.work_dashboard_management
        },
    ]
    return (
        <motion.div
        initial="hidden"
        whileInView="visible"
        transition={{ staggerChildren: 0.2 }} 
        viewport={{once:true}}      
         id='work' className='flex flex-col items-center gap-7 px-4 pt-30 text-gray-700 dark:text-white'>
            <Tittle tittle='Our Work' desc='Explore our portfolio of successful projects and
         see how we help businesses grow and thrive in the digital world.' />
            <div className='grid gap-6 w-full max-w-5xl grid-cols-3'>
                {
                    workdata.map((work, index) => (
                        <motion.div 
                        initial="hidden"            
                        whileInView="visible"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        transition={{ duration: 0.4,delay: index * 0.2 }}
                        viewport={{ once: true }}
                        key={index } className='hover:scale-105 duration-200'>
                            <img src={work.image} alt={work.tittle} />
                          <div className='flex flex-col justify-center items-center'> 
                             <h3 className='text-xl font-bold mt-4'>{work.tittle}</h3>
                            <p className='text-gray-400'>{work.description}</p></div>
                        </motion.div>
                    ))
                }
            </div>
        </motion.div>
    )
}

export default Work