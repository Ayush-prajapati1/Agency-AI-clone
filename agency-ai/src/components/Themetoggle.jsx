import React from 'react'
import assets from '../assets/assets'
import { useEffect } from 'react'

const Themetoggle = ({theme,setTheme}) => {
  useEffect(() => { 
    const preferdark =window.matchMedia('(prefers-color-scheme: dark)').matches;
    if(preferdark){
      setTheme('dark')
    } else {
      setTheme('light')
    }
  },[])

  useEffect(() => {
    if(theme==='dark'){
      document.documentElement.classList.add('dark')  
    } else {
      document.documentElement.classList.remove('dark')
    }
  })
  return (
   <>
   <button  >
    {theme==='dark'?(<img onClick={()=>setTheme('light')} src={assets.sun_icon} width={20} alt="sun icon" className='size-8.5 p-1.5 border border-gray-500 rounded-full' />):(<img onClick={()=>setTheme('dark')} src={assets.moon_icon} width={20} alt="moon icon" className='size-8.5 p-1.5 border border-gray-500 rounded-full' />)}
   </button>
   </>
  )
}

export default Themetoggle