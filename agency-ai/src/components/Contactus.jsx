import React from 'react'
import Tittle from './Tittle'
import assets from '../assets/assets'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'

const Contactus = () => {
    const onSubmit = async (event) => {
    event.preventDefault();
   
    const formData = new FormData(event.target);

    formData.append("access_key", "563675b9-1d47-4b29-9e62-febb2f0e64d9");

    try{
       const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      toast.success("Form submitted successfully!");
      event.target.reset();
    } else {
        toast.error("Failed to submit form.");
    
    }
    } catch(error){
        toast.error("Failed to submit form.");
    }


    
};
    return (
        <motion.div
        initial="hidden"
        whileInView="visible"
        transition={{ staggerChildren: 0.2 }} 
        viewport={{once:true}}
         id='contact-us' className='flex flex-col items-center gap-5 px-4 text-gray-800 dark:text-white mt-20'>
            <Tittle tittle='Reach out of us' desc='Get in touch with us for any inquiries or support.' />

            <motion.form 
           initial={{ opacity: 0 ,y:30 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5,delay:0.2  }}
              viewport={{ once: true }}
            onSubmit={onSubmit} className='grid grid-cols-2 gap-3 max-w-2xl w-full' >
                <div>
                    <p>Your name</p>
                    <div className='flex pl-3 border border-gray-300 dark:border-gray-600 rounded '>
                        <img src={assets.person_icon} alt="" />
                        <input name='name' type="text" placeholder='Enter your name' className='w-full p-3 outline-none ' required />
                    </div>
                </div>
                <div>
                    <p>Email-id</p>
                    <div className='flex pl-3 border border-gray-300 dark:border-gray-600 rounded '>
                        <img src={assets.email_icon} alt="" />
                        <input name='email' type="email" placeholder='Enter your email-id' className='w-full p-3 outline-none ' required />
                    </div>
                </div>

                <div className='sm:col-span-2 '>
                    <p className='font-medium mb-2'>Message</p>
                    <textarea name='message' rows={8} placeholder='Enter your message' className='w-full p-3 border border-gray-300 dark:border-gray-600 rounded outline-none' required></textarea>
                </div>

                <button type='submit' className='w-max flex gap-2 text-white px-5 py-2 bg-blue-800 rounded-full cursor-pointer hover:scale-103 transition-all'>submit <img src={assets.arrow_icon} alt="" className='w-4' /></button>

            </motion.form>

        </motion.div>
    )
}

export default Contactus