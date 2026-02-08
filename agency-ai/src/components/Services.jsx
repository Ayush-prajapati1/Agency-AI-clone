import React from 'react'
import assets from '../assets/assets'
import Tittle from './Tittle'
import Servicecard from './Servicecard'
import { motion } from 'motion/react'

const Services = () => {
    const servicesData=[
        {
            tittle:'Advertising',
            description:'We create compelling ad campaigns that resonate with your target audience',
            icon : assets.ads_icon
        },
        {
            tittle:'Marketing',
            description:'We develop strategic marketing plans that help your brand reach new audiences and build lasting relationships.',
            icon:assets.marketing_icon
        },
        {
            tittle:'Content Creation',
            description:'Our design team creates visually stunning and user-friendly interfaces that enhance your brand identity.',
            icon:assets.content_icon
        },
        {
            tittle:'Social Media',
            description:'We manage your social media presence to build community and drive engagement.',
            icon:assets.social_icon,
        }
    ]
  return (
    <div 
    initial="hidden"
    whileInView="visible"
    transition={{ staggerChildren: 0.2 }} 
    viewport={{once:true}}
    
    id='services' className='realative flex  flex-col items-center '>
                   <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70 -z-1 dark:hidden'/>

            <Tittle tittle='How can we help?' desc='We offer a wide range of services to help your business grow and succeed in the digital world.' />
            <div className='flex flex-row md:grid grid-cols-2 gap-10 px-4 justify-center'>
                {servicesData.map((service,index)=>(
                    <Servicecard key={index} service={service} index={index}/>
                ) )}
            </div>
            
    </div>
  )
}

export default Services