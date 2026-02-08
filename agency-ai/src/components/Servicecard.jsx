import React from 'react'
import { motion } from 'motion/react'
const Servicecard = ({ service, index }) => {
    return (
        <motion.div 
        initial="hidden"
        whileInView="visible"
        variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
        }}
        transition={{ duration: 0.5,delay: index * 0.2 }}
        viewport={{ once: true }}   
        
        className="w-full md:w-80 p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-transform duration-200 transform hover:-translate-y-1 my-4">
            <div className="flex items-start gap-4">
                <div className=" w-16 h-16 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-full border border-gray-200 dark:border-gray-600">
                    <img src={service.icon} className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{service.tittle}</h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{service.description}</p>
                </div>
            </div>
        </motion.div>
    )
}

export default Servicecard